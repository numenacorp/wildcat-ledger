"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LedgerManualJournalsService = exports.LEDGER_JOURNAL_ERRORS = void 0;
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const CreateManualJournal_service_1 = require("../../ManualJournals/commands/CreateManualJournal.service");
const EditManualJournal_service_1 = require("../../ManualJournals/commands/EditManualJournal.service");
const DeleteManualJournal_service_1 = require("../../ManualJournals/commands/DeleteManualJournal.service");
const constants_1 = require("../../ManualJournals/constants");
const ExtAudit_service_1 = require("../common/ExtAudit.service");
const ExtUnitOfWork_service_1 = require("../common/ExtUnitOfWork.service");
const ExternalIds_service_1 = require("../common/ExternalIds.service");
const ExtMetadata_service_1 = require("../common/ExtMetadata.service");
const ExtDocuments_service_1 = require("../common/ExtDocuments.service");
const ExtLines_service_1 = require("../common/ExtLines.service");
const ExtSequences_service_1 = require("../common/ExtSequences.service");
const ExtServiceLocator_service_1 = require("../common/ExtServiceLocator.service");
const LedgerRows_service_1 = require("../common/LedgerRows.service");
const decimal_1 = require("../common/decimal");
const timestamps_1 = require("../common/timestamps");
const versions_1 = require("../common/versions");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const ExtAccountTree_service_1 = require("../Accounts/ExtAccountTree.service");
const LedgerAccounts_constants_1 = require("../Accounts/LedgerAccounts.constants");
const ExtLock_service_1 = require("../Lock/ExtLock.service");
const ExtTracking_service_1 = require("../Tracking/ExtTracking.service");
const LedgerAccounts_service_1 = require("../Accounts/LedgerAccounts.service");
const ExtParties_service_1 = require("../Trade/ExtParties.service");
const SEQUENCE = 'manual_journal';
exports.LEDGER_JOURNAL_ERRORS = {
    JOURNAL_LINE_PARTY_REQUIRED: 'JOURNAL_LINE_PARTY_REQUIRED',
    JOURNAL_LINE_NAMES_ONE_PARTY: 'JOURNAL_LINE_NAMES_ONE_PARTY',
};
let LedgerManualJournalsService = class LedgerManualJournalsService {
    constructor(tenantKnex, uow, externalIds, metadata, documents, lines, sequences, tree, tracking, lock, locator, ledgerRows, accounts, parties, audit) {
        this.tenantKnex = tenantKnex;
        this.uow = uow;
        this.externalIds = externalIds;
        this.metadata = metadata;
        this.documents = documents;
        this.lines = lines;
        this.sequences = sequences;
        this.tree = tree;
        this.tracking = tracking;
        this.lock = lock;
        this.locator = locator;
        this.ledgerRows = ledgerRows;
        this.accounts = accounts;
        this.parties = parties;
        this.audit = audit;
        this.describe = async (journalId) => ({
            state: 'live',
            version: (await this.documents.get(LedgerExt_constants_1.ExtRecordKind.ManualJournal, journalId))
                ?.version ?? 1,
        });
    }
    async finishAudit(logged) {
        if (logged.length === 0)
            return;
        const views = await this.views(logged.map(([journalId]) => journalId));
        for (const [journalId, auditId] of logged) {
            await this.audit.finish(auditId, views.get(journalId) ?? null);
        }
    }
    async create(dto) {
        const kind = LedgerExt_constants_1.ExtRecordKind.ManualJournal;
        const { version: _version, ...body } = dto;
        if (dto.externalId) {
            const held = await this.externalIds.findRecordId(kind, dto.externalId);
            if (held !== null) {
                await this.externalIds.createOnce({
                    kind,
                    externalId: dto.externalId,
                    body,
                    describe: this.describe,
                    create: async () => held,
                    read: async (id) => id,
                });
                return {
                    journal: await this.get(held),
                    created: false,
                    replayed: true,
                };
            }
        }
        const [prepared] = await this.prepare([dto]);
        const number = await this.sequences.next(SEQUENCE);
        const logged = [];
        const { recordId, created, replayed } = await this.externalIds.createOnce({
            kind,
            externalId: dto.externalId,
            body,
            describe: this.describe,
            create: (trx) => {
                logged.length = 0;
                return this.createInTransaction(prepared, number, trx, logged);
            },
            read: async (id) => id,
        });
        if (created)
            await this.finishAudit(logged);
        return { journal: await this.get(recordId), created, replayed };
    }
    async createBulk(dtos) {
        const kind = LedgerExt_constants_1.ExtRecordKind.ManualJournal;
        const seen = new Set();
        dtos.forEach((dto) => {
            if (!dto.externalId)
                return;
            if (seen.has(dto.externalId)) {
                throw new ServiceError_1.ServiceError(LedgerExt_constants_1.ERRORS.EXTERNAL_ID_IN_USE, 'Two journals of the request carry the same external id.', { externalId: dto.externalId });
            }
            seen.add(dto.externalId);
        });
        const heldIds = new Map();
        for (let i = 0; i < dtos.length; i += 1) {
            const { version: _version, ...body } = dtos[i];
            if (!body.externalId)
                continue;
            const held = await this.externalIds.findRecordId(kind, body.externalId);
            if (held === null)
                continue;
            await this.externalIds.createOnce({
                kind,
                externalId: body.externalId,
                body,
                describe: this.describe,
                create: async () => held,
                read: async (id) => id,
            });
            heldIds.set(i, held);
        }
        const fresh = dtos
            .map((dto, i) => ({ dto, i }))
            .filter(({ i }) => !heldIds.has(i));
        const prepared = await this.prepare(fresh.map(({ dto }) => dto));
        const firstNumber = prepared.length > 0
            ? await this.sequences.next(SEQUENCE, prepared.length)
            : 0;
        const logged = [];
        const madeIds = await this.uow.withTransaction(async (trx) => {
            const written = [];
            logged.length = 0;
            for (let i = 0; i < prepared.length; i += 1) {
                const { externalId } = prepared[i].dto;
                const number = firstNumber + i;
                const { version: _version, ...body } = prepared[i].dto;
                const { recordId } = await this.externalIds.createOnce({
                    kind,
                    externalId,
                    body,
                    describe: this.describe,
                    create: (innerTrx) => this.createInTransaction(prepared[i], number, innerTrx, logged),
                    read: async (id) => id,
                    trx,
                });
                written.push(recordId);
            }
            return written;
        });
        await this.finishAudit(logged);
        const ids = dtos.map((_dto, i) => heldIds.has(i)
            ? heldIds.get(i)
            : madeIds[fresh.findIndex((entry) => entry.i === i)]);
        const views = await this.views(ids);
        return ids.map((id) => views.get(id));
    }
    async edit(journalId, dto) {
        await this.rowOrThrow(journalId);
        const version = (0, versions_1.requireVersion)(dto.version);
        const [prepared] = await this.prepare([dto], await this.tracking.carriedBy(LedgerExt_constants_1.ExtRecordKind.ManualJournalEntry, journalId));
        const logged = [];
        await (0, versions_1.refusingStale)(() => this.uow.withTransaction((trx) => {
            logged.length = 0;
            return this.editInTransaction(journalId, prepared, trx, version, logged);
        }), () => this.get(journalId));
        await this.finishAudit(logged);
        return this.get(journalId);
    }
    async editInTransaction(journalId, prepared, trx, version, logged) {
        const kind = LedgerExt_constants_1.ExtRecordKind.ManualJournal;
        const { dto } = prepared;
        const old = await this.rowOrThrow(journalId, trx);
        await this.raise(journalId, version, trx);
        const oldDocument = await this.documents.get(kind, journalId, trx);
        const before = (await this.views([journalId])).get(journalId) ?? null;
        await this.lock.assertOpen([oldDocument?.transactedOn, prepared.postedOn], trx);
        const editJournal = await this.locator.resolve(EditManualJournal_service_1.EditManualJournal);
        await editJournal.editJournalEntries(journalId, this.toBigcapitalDto(prepared, old.journalNumber), trx);
        if (dto.externalId !== undefined) {
            const current = await this.externalIds.findExternalId(kind, journalId, trx);
            if (current === null && dto.externalId) {
                await this.externalIds.attach(kind, journalId, dto.externalId, trx);
            }
            else if (current !== null && current !== (dto.externalId ?? null)) {
                throw new ServiceError_1.ServiceError(LedgerExt_constants_1.ERRORS.EXTERNAL_ID_FIXED, 'The external id of a record cannot be changed or removed.', { externalId: current });
            }
        }
        const { version: _version, ...held } = dto;
        await this.externalIds.rehash(kind, journalId, (externalId) => ({ ...held, externalId }), trx);
        await this.writeCompanions(journalId, prepared, trx, {
            keepLineIds: true,
        });
        const auditId = await this.audit.record({
            action: 'edit',
            subject: kind,
            subjectId: journalId,
            number: old.journalNumber ?? null,
            before,
        }, trx);
        logged?.push([journalId, auditId]);
    }
    async raise(journalId, version, trx) {
        const kind = LedgerExt_constants_1.ExtRecordKind.ManualJournal;
        await this.documents.upsert(kind, journalId, {}, trx);
        await (0, versions_1.raiseVersion)(trx, 'ext_documents', { kind, recordId: journalId }, version);
    }
    async delete(journalId, expected) {
        await this.rowOrThrow(journalId);
        const version = (0, versions_1.requireVersion)(expected);
        const document = await this.documents.get(LedgerExt_constants_1.ExtRecordKind.ManualJournal, journalId);
        await this.lock.assertOpen([document?.transactedOn]);
        const before = (await this.views([journalId])).get(journalId) ?? null;
        const deleteJournal = await this.locator.resolve(DeleteManualJournal_service_1.DeleteManualJournalService);
        await (0, versions_1.refusingStale)(() => this.uow.withTransaction(async (trx) => {
            await this.rowOrThrow(journalId, trx);
            await this.raise(journalId, version, trx);
            await this.lock.assertOpen([document?.transactedOn], trx);
            const lines = await this.lines.list(LedgerExt_constants_1.ExtRecordKind.ManualJournalEntry, journalId, trx);
            await deleteJournal.deleteManualJournal(journalId, trx);
            await this.externalIds.markDeleted(LedgerExt_constants_1.ExtRecordKind.ManualJournal, journalId, trx);
            await this.documents.remove(LedgerExt_constants_1.ExtRecordKind.ManualJournal, journalId, trx);
            await this.metadata.remove(LedgerExt_constants_1.ExtRecordKind.ManualJournal, journalId, trx);
            await this.metadata.remove(LedgerExt_constants_1.ExtRecordKind.ManualJournalEntry, lines.map((line) => line.id), trx);
            await this.tracking.removeLineLinks(lines.map((line) => line.id), trx);
            await this.lines.remove(LedgerExt_constants_1.ExtRecordKind.ManualJournalEntry, journalId, trx);
            await this.audit.record({
                action: 'delete',
                subject: LedgerExt_constants_1.ExtRecordKind.ManualJournal,
                subjectId: journalId,
                number: before?.journalNumber ?? null,
                before,
            }, trx);
        }), () => this.get(journalId));
    }
    async get(journalId) {
        await this.rowOrThrow(journalId);
        return (await this.views([journalId])).get(journalId);
    }
    async list(query) {
        const page = Math.max(1, Number(query.page) || 1);
        const pageSize = Math.min(Math.max(1, Number(query.pageSize) || 50), 200);
        const knex = this.tenantKnex();
        const scope = () => {
            const builder = knex('manual_journals as j').leftJoin('ext_documents as d', function joinDocument() {
                this.on('d.record_id', '=', 'j.id').andOn('d.kind', '=', knex.raw('?', [LedgerExt_constants_1.ExtRecordKind.ManualJournal]));
            });
            if (query.from)
                builder.where('d.transacted_on', '>=', (0, timestamps_1.toPlainDate)(query.from));
            if (query.to)
                builder.where('d.transacted_on', '<=', (0, timestamps_1.toPlainDate)(query.to));
            if (query.externalIds !== undefined) {
                const externalIds = query.externalIds
                    .split(',')
                    .map((id) => id.trim())
                    .filter(Boolean);
                builder.whereIn('j.id', knex('ext_external_ids')
                    .where({ kind: LedgerExt_constants_1.ExtRecordKind.ManualJournal, live: 1 })
                    .whereIn('externalId', externalIds.length ? externalIds : [''])
                    .select('recordId'));
            }
            return builder;
        };
        const [{ total }] = await scope().count({ total: '*' });
        const rows = await scope()
            .orderBy('j.id', 'asc')
            .limit(pageSize)
            .offset((page - 1) * pageSize)
            .select('j.id');
        const ids = rows.map((row) => Number(row.id));
        const views = await this.views(ids);
        return {
            data: ids.map((id) => views.get(id)),
            pagination: { total: Number(total), page, pageSize },
        };
    }
    async views(journalIds) {
        const views = new Map();
        if (journalIds.length === 0)
            return views;
        const knex = this.tenantKnex();
        const kind = LedgerExt_constants_1.ExtRecordKind.ManualJournal;
        const [journals, entries, externalIds, documents, metadata, lines, nodes] = await Promise.all([
            knex('manual_journals').whereIn('id', journalIds),
            knex('manual_journals_entries')
                .whereIn('manualJournalId', journalIds)
                .orderBy(['manualJournalId', 'index']),
            this.externalIds.findExternalIds(kind, journalIds),
            this.documents.getMany(kind, journalIds),
            this.metadata.getMany(kind, journalIds),
            this.lines.listMany(LedgerExt_constants_1.ExtRecordKind.ManualJournalEntry, journalIds),
            this.tree.list(),
        ]);
        const tracking = await this.tracking.ofLines([...lines.values()].flatMap((list) => list.map((line) => line.id)));
        const nodeById = new Map(nodes.map((node) => [node.accountId, node]));
        const contactIds = [
            ...new Set(entries
                .map((entry) => entry.contactId)
                .filter((id) => id !== null && id !== undefined)
                .map(Number)),
        ];
        const partyKindOf = await this.parties.kindsOf(contactIds);
        const idsOfKind = (kind) => contactIds.filter((id) => partyKindOf.get(id) === kind);
        const [customerExternalIds, vendorExternalIds] = await Promise.all([
            this.externalIds.findExternalIds(LedgerExt_constants_1.ExtRecordKind.Customer, idsOfKind(LedgerExt_constants_1.ExtRecordKind.Customer)),
            this.externalIds.findExternalIds(LedgerExt_constants_1.ExtRecordKind.Vendor, idsOfKind(LedgerExt_constants_1.ExtRecordKind.Vendor)),
        ]);
        journals.forEach((journal) => {
            const id = Number(journal.id);
            const document = documents.get(id);
            const lineByIndex = new Map((lines.get(id) ?? []).map((line) => [line.index, line]));
            views.set(id, {
                id,
                externalId: externalIds.get(id) ?? null,
                journalNumber: journal.journalNumber,
                postedOn: document?.transactedOn ?? String(journal.date).slice(0, 10),
                version: document?.version ?? 1,
                description: journal.description ?? null,
                reference: journal.reference ?? null,
                createdBy: document?.createdBy ?? null,
                metadata: metadata.get(id) ?? null,
                entries: entries
                    .filter((entry) => Number(entry.manualJournalId) === id)
                    .map((entry) => {
                    const line = lineByIndex.get(Number(entry.index));
                    const node = nodeById.get(Number(entry.accountId));
                    return {
                        id: line?.id ?? Number(entry.id),
                        externalId: line?.externalId ?? null,
                        accountId: Number(entry.accountId),
                        account: {
                            id: Number(entry.accountId),
                            code: node?.code ?? null,
                            name: node?.name ?? null,
                        },
                        debit: (0, decimal_1.fromThousandths)((0, decimal_1.toThousandths)(String(entry.debit ?? 0))),
                        credit: (0, decimal_1.fromThousandths)((0, decimal_1.toThousandths)(String(entry.credit ?? 0))),
                        note: entry.note ?? null,
                        customerId: partyKindOf.get(Number(entry.contactId)) ===
                            LedgerExt_constants_1.ExtRecordKind.Customer
                            ? Number(entry.contactId)
                            : null,
                        customerExternalId: customerExternalIds.get(Number(entry.contactId)) ?? null,
                        vendorId: partyKindOf.get(Number(entry.contactId)) ===
                            LedgerExt_constants_1.ExtRecordKind.Vendor
                            ? Number(entry.contactId)
                            : null,
                        vendorExternalId: vendorExternalIds.get(Number(entry.contactId)) ?? null,
                        tracking: (line ? (tracking.get(line.id) ?? []) : []).map((t) => ({
                            id: t.id,
                            category: t.category,
                            option: t.option,
                            optionName: t.optionName,
                        })),
                    };
                }),
            });
        });
        return views;
    }
    async prepare(dtos, carried = []) {
        const days = dtos.map((dto) => (0, timestamps_1.toPlainDate)(dto.postedOn));
        const accountIds = [
            ...new Set(dtos.flatMap((dto) => dto.entries.map((e) => e.accountId))),
        ];
        const knex = this.tenantKnex();
        const [accounts, nodes] = await Promise.all([
            knex('accounts').whereIn('id', accountIds).select('id', 'slug'),
            this.tree.list(),
        ]);
        const presented = new Set(nodes.map((node) => node.accountId));
        const slugById = new Map(accounts.map((account) => [Number(account.id), account.slug]));
        const missing = accountIds.filter((id) => !slugById.has(id) || !presented.has(id));
        if (missing.length > 0) {
            throw new ServiceError_1.ServiceError(LedgerAccounts_constants_1.ACCOUNT_ERRORS.ACCOUNT_NOT_FOUND, 'An account of the journal was not found.', { accountIds: missing }, common_1.HttpStatus.NOT_FOUND);
        }
        await this.accounts.assertPostable(accountIds);
        dtos.forEach((dto) => this.assertBalanced(dto));
        await this.lock.assertOpen(days);
        const named = (value) => value !== null && value !== undefined;
        const customerIds = new Set();
        const vendorIds = new Set();
        const customerExternalIds = new Set();
        const vendorExternalIds = new Set();
        dtos.forEach((dto) => dto.entries.forEach((entry, index) => {
            const slug = slugById.get(entry.accountId);
            const refuse = (type, message) => {
                throw new ServiceError_1.ServiceError(type, message, {
                    index: index + 1,
                    accountId: entry.accountId,
                });
            };
            const customer = named(entry.customerId) || named(entry.customerExternalId);
            const vendor = named(entry.vendorId) || named(entry.vendorExternalId);
            if ((customer && vendor) ||
                (named(entry.customerId) && named(entry.customerExternalId)) ||
                (named(entry.vendorId) && named(entry.vendorExternalId))) {
                refuse(exports.LEDGER_JOURNAL_ERRORS.JOURNAL_LINE_NAMES_ONE_PARTY, 'A journal line names one party, a customer or a vendor, and names it once.');
            }
            if (slug === 'accounts-receivable' && !customer) {
                refuse(exports.LEDGER_JOURNAL_ERRORS.JOURNAL_LINE_PARTY_REQUIRED, 'A journal line to the receivable account names its customer.');
            }
            if (slug === 'accounts-payable' && !vendor) {
                refuse(exports.LEDGER_JOURNAL_ERRORS.JOURNAL_LINE_PARTY_REQUIRED, 'A journal line to the payable account names its vendor.');
            }
            if (named(entry.customerId))
                customerIds.add(entry.customerId);
            if (named(entry.vendorId))
                vendorIds.add(entry.vendorId);
            if (named(entry.customerExternalId)) {
                customerExternalIds.add(entry.customerExternalId);
            }
            if (named(entry.vendorExternalId)) {
                vendorExternalIds.add(entry.vendorExternalId);
            }
        }));
        for (const id of customerIds) {
            await this.parties.get(LedgerExt_constants_1.ExtRecordKind.Customer, id);
        }
        for (const id of vendorIds) {
            await this.parties.get(LedgerExt_constants_1.ExtRecordKind.Vendor, id);
        }
        const customerIdOf = new Map();
        const vendorIdOf = new Map();
        for (const externalId of customerExternalIds) {
            const id = await this.parties.findByExternalId(LedgerExt_constants_1.ExtRecordKind.Customer, externalId);
            if (id === null) {
                this.parties.notFound(LedgerExt_constants_1.ExtRecordKind.Customer, { externalId });
            }
            customerIdOf.set(externalId, id);
        }
        for (const externalId of vendorExternalIds) {
            vendorIdOf.set(externalId, await this.uow.withTransaction((trx) => this.parties.ensure(LedgerExt_constants_1.ExtRecordKind.Vendor, externalId, trx)));
        }
        const contactOf = (entry) => entry.customerId ??
            entry.vendorId ??
            (named(entry.customerExternalId)
                ? customerIdOf.get(entry.customerExternalId)
                : undefined) ??
            (named(entry.vendorExternalId)
                ? vendorIdOf.get(entry.vendorExternalId)
                : undefined) ??
            undefined;
        const resolvedTracking = await this.tracking.resolve(dtos.flatMap((dto) => dto.entries.flatMap((entry) => entry.tracking ?? [])), carried);
        return dtos.map((dto, i) => ({
            dto,
            postedOn: days[i],
            date: days[i],
            entries: dto.entries.map((entry, index) => ({
                index: index + 1,
                accountId: entry.accountId,
                debit: Number(entry.debit),
                credit: Number(entry.credit),
                note: entry.note,
                contactId: contactOf(entry),
                trackingCategories: (entry.tracking ?? []).map((t) => resolvedTracking.get(this.tracking.key(t))),
            })),
        }));
    }
    assertBalanced(dto) {
        let debits = 0n;
        let credits = 0n;
        dto.entries.forEach((entry, index) => {
            const debit = (0, decimal_1.toThousandths)(entry.debit);
            const credit = (0, decimal_1.toThousandths)(entry.credit);
            if (debit !== 0n && credit !== 0n) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.CREDIT_DEBIT_NOT_EQUAL, 'A journal line is either a debit or a credit, not both.', { index: index + 1 });
            }
            debits += debit;
            credits += credit;
        });
        if (debits !== credits) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.CREDIT_DEBIT_NOT_EQUAL, `Credits (${(0, decimal_1.fromThousandths)(credits)}) and debits (${(0, decimal_1.fromThousandths)(debits)}) must balance.`);
        }
    }
    toBigcapitalDto(prepared, journalNumber) {
        return {
            date: prepared.date,
            journalNumber,
            reference: prepared.dto.reference,
            description: prepared.dto.description,
            publish: true,
            entries: prepared.entries,
        };
    }
    async createInTransaction(prepared, number, trx, logged) {
        await this.lock.assertOpen([prepared.postedOn], trx);
        const createJournal = await this.locator.resolve(CreateManualJournal_service_1.CreateManualJournalService);
        const journal = await createJournal.makeJournalEntries(this.toBigcapitalDto(prepared, `JE-${String(number).padStart(6, '0')}`), trx);
        const journalId = journal.id;
        await this.writeCompanions(journalId, prepared, trx, {
            keepLineIds: false,
        });
        const auditId = await this.audit.record({
            action: 'create',
            subject: LedgerExt_constants_1.ExtRecordKind.ManualJournal,
            subjectId: journalId,
            number: `JE-${String(number).padStart(6, '0')}`,
        }, trx);
        logged?.push([journalId, auditId]);
        return journalId;
    }
    async writeCompanions(journalId, prepared, trx, options) {
        const { dto } = prepared;
        await this.ledgerRows.rememberPosted(prepared.entries.map((entry) => entry.accountId), trx);
        await this.documents.upsert(LedgerExt_constants_1.ExtRecordKind.ManualJournal, journalId, {
            transactedOn: prepared.postedOn,
            ...(dto.createdBy !== undefined ? { createdBy: dto.createdBy } : {}),
        }, trx);
        await this.metadata.set(LedgerExt_constants_1.ExtRecordKind.ManualJournal, journalId, dto.metadata, trx);
        const entries = await trx('manual_journals_entries')
            .where({ manualJournalId: journalId })
            .orderBy('index');
        const before = await this.lines.list(LedgerExt_constants_1.ExtRecordKind.ManualJournalEntry, journalId, trx);
        const existing = options.keepLineIds ? before : [];
        const existingByIndex = new Map(existing.map((line) => [line.index, line]));
        const stored = await this.lines.replace(LedgerExt_constants_1.ExtRecordKind.ManualJournalEntry, journalId, dto.entries.map((entry, i) => ({
            id: existingByIndex.get(i + 1)?.id,
            entryId: Number(entries[i]?.id) || null,
            externalId: entry.externalId ?? null,
        })), trx);
        const storedIds = new Set(stored.map((line) => line.id));
        await this.tracking.removeLineLinks(before.map((line) => line.id).filter((id) => !storedIds.has(id)), trx);
        await this.tracking.syncJournalLinks(stored, trx);
    }
    async rowOrThrow(journalId, trx) {
        let row = null;
        if (Number.isInteger(journalId)) {
            const query = (trx ?? this.tenantKnex())('manual_journals')
                .where({ id: journalId })
                .first();
            row = await (trx ? query.forUpdate() : query);
        }
        if (!row) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.NOT_FOUND, 'The manual journal was not found.', { journalId }, common_1.HttpStatus.NOT_FOUND);
        }
        return row;
    }
};
exports.LedgerManualJournalsService = LedgerManualJournalsService;
exports.LedgerManualJournalsService = LedgerManualJournalsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, ExtUnitOfWork_service_1.ExtUnitOfWork,
        ExternalIds_service_1.ExternalIdsService,
        ExtMetadata_service_1.ExtMetadataService,
        ExtDocuments_service_1.ExtDocumentsService,
        ExtLines_service_1.ExtLinesService,
        ExtSequences_service_1.ExtSequencesService,
        ExtAccountTree_service_1.ExtAccountTreeService,
        ExtTracking_service_1.ExtTrackingService,
        ExtLock_service_1.ExtLockService,
        ExtServiceLocator_service_1.ExtServiceLocator,
        LedgerRows_service_1.LedgerRowsService,
        LedgerAccounts_service_1.LedgerAccountsService,
        ExtParties_service_1.ExtPartiesService,
        ExtAudit_service_1.ExtAuditService])
], LedgerManualJournalsService);
//# sourceMappingURL=LedgerManualJournals.service.js.map