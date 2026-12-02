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
exports.TradeDocumentsService = void 0;
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const chunks_1 = require("../common/chunks");
const ExtAudit_service_1 = require("../common/ExtAudit.service");
const ExtUnitOfWork_service_1 = require("../common/ExtUnitOfWork.service");
const ExternalIds_service_1 = require("../common/ExternalIds.service");
const ExtMetadata_service_1 = require("../common/ExtMetadata.service");
const ExtLines_service_1 = require("../common/ExtLines.service");
const ExtSequences_service_1 = require("../common/ExtSequences.service");
const money_1 = require("../common/money");
const LedgerPostings_service_1 = require("../common/LedgerPostings.service");
const timestamps_1 = require("../common/timestamps");
const versions_1 = require("../common/versions");
const LedgerAccounts_service_1 = require("../Accounts/LedgerAccounts.service");
const ExtLock_service_1 = require("../Lock/ExtLock.service");
const ExtTracking_service_1 = require("../Tracking/ExtTracking.service");
const CreditApplications_service_1 = require("./CreditApplications.service");
const ExtParties_service_1 = require("./ExtParties.service");
const TradeLedger_service_1 = require("./TradeLedger.service");
const TradePaymentViews_service_1 = require("./TradePaymentViews.service");
const tradePresenters_1 = require("./tradePresenters");
const trade_constants_1 = require("./trade.constants");
const DUE_ON_RECEIPT = 'due_on_receipt';
const ZERO = /^-?0*(\.0*)?$/;
const turned = (rate) => ZERO.test(rate) ? rate : rate.startsWith('-') ? rate.slice(1) : `-${rate}`;
let TradeDocumentsService = class TradeDocumentsService {
    constructor(tenantKnex, uow, externalIds, metadata, lines, sequences, accounts, tracking, lock, parties, ledger, paymentViews, audit, applications) {
        this.tenantKnex = tenantKnex;
        this.uow = uow;
        this.externalIds = externalIds;
        this.metadata = metadata;
        this.lines = lines;
        this.sequences = sequences;
        this.accounts = accounts;
        this.tracking = tracking;
        this.lock = lock;
        this.parties = parties;
        this.ledger = ledger;
        this.paymentViews = paymentViews;
        this.audit = audit;
        this.applications = applications;
    }
    async create(config, input) {
        const becomes = config.negativeTotalBecomes?.();
        const total = (input.entries ?? []).reduce((sum, entry) => sum + (0, money_1.lineCents)(entry.rate, entry.quantity ?? '1'), 0n);
        const heldByCredit = becomes && input.externalId
            ? (await this.externalIds.findRecordId(config.documentKind, input.externalId)) === null &&
                (await this.externalIds.findRecordId(becomes.documentKind, input.externalId)) !== null
            : false;
        if (becomes && (total < 0n || heldByCredit)) {
            return this.create(becomes, {
                ...input,
                entries: input.entries.map((entry) => ({
                    ...entry,
                    rate: turned(entry.rate),
                })),
            });
        }
        const { version: _version, ...body } = input;
        const describe = async (id) => {
            const row = await this.rowOrThrow(config, id);
            return {
                state: row.voidedAt ? 'voided' : 'live',
                version: Number(row.version),
            };
        };
        if (input.externalId) {
            const held = await this.externalIds.findRecordId(config.documentKind, input.externalId);
            if (held !== null) {
                const { recordId } = await this.externalIds.createOnce({
                    kind: config.documentKind,
                    externalId: input.externalId,
                    body,
                    describe,
                    create: async () => held,
                    read: async (id) => id,
                });
                return {
                    document: await this.get(config, recordId),
                    created: false,
                    replayed: true,
                };
            }
        }
        const prepared = await this.prepare(config, input, Boolean(input.opening));
        await this.lock.assertOpen([await this.ledger.entryDay(prepared)]);
        const number = config.numbered
            ? (input.number ??
                `${config.numberPrefix}${String(await this.sequences.next(config.numberSequence)).padStart(6, '0')}`)
            : null;
        let logged = null;
        const { recordId, created, replayed } = await this.externalIds.createOnce({
            kind: config.documentKind,
            externalId: input.externalId,
            body,
            describe,
            create: async (trx) => {
                const id = await this.write(config, null, prepared, number, trx);
                logged = await this.audit.record({
                    action: 'create',
                    subject: config.documentKind,
                    subjectId: id,
                    number: number ?? input.reference ?? null,
                    index: true,
                }, trx);
                return id;
            },
            read: async (id) => id,
        });
        const document = await this.get(config, recordId);
        if (!created)
            return { document, created, replayed };
        await this.audit.finish(logged, (0, tradePresenters_1.presentDocument)(config, document));
        return { document, created, replayed };
    }
    async edit(config, documentId, input) {
        const row = await this.rowOrThrow(config, documentId);
        this.assertNotVoided(config, row);
        const version = (0, versions_1.requireVersion)(input.version);
        const prepared = await this.prepare(config, input, Boolean(row.opening), await this.tracking.carriedBy(config.lineKind, documentId));
        const before = await this.get(config, documentId);
        const logged = await (0, versions_1.refusingStale)(() => this.uow.withTransaction(async (trx) => {
            await this.write(config, documentId, prepared, input.number ?? null, trx, version);
            return this.audit.record({
                action: 'edit',
                subject: config.documentKind,
                subjectId: documentId,
                number: before.number ?? before.reference,
                before: (0, tradePresenters_1.presentDocument)(config, before),
                index: true,
            }, trx);
        }), async () => (0, tradePresenters_1.presentDocument)(config, await this.get(config, documentId)));
        const document = await this.get(config, documentId);
        await this.audit.finish(logged, (0, tradePresenters_1.presentDocument)(config, document));
        return document;
    }
    assertNotVoided(config, row) {
        if (!row.voidedAt)
            return;
        throw new ServiceError_1.ServiceError(config.errors.voided, `The ${config.nouns.document} is voided and cannot be edited.`, { [config.idKeys.document]: Number(row.id) });
    }
    async void(config, documentId, expected) {
        const before = await this.get(config, documentId);
        if (before.voidedAt)
            return before;
        const version = (0, versions_1.requireVersion)(expected);
        const logged = await (0, versions_1.refusingStale)(() => this.uow.withTransaction(async (trx) => {
            const document = await this.rowOrThrow(config, documentId, trx);
            if (document.voidedAt)
                return null;
            await (0, versions_1.raiseVersion)(trx, TradeLedger_service_1.DOCUMENTS_TABLE, { id: documentId }, version);
            if ((await this.ledger.paidOn(config, documentId, trx)) > 0n) {
                throw new ServiceError_1.ServiceError(config.errors.hasPayments, `The ${config.nouns.document} has ${config.nouns.settlements} and cannot be voided.`, { [config.idKeys.document]: documentId });
            }
            await this.lock.assertOpen([await this.ledger.entryDay(document)], trx);
            await trx(TradeLedger_service_1.DOCUMENTS_TABLE).where({ id: documentId }).update({
                voidedAt: new Date().toISOString(),
                updatedAt: trx.fn.now(),
            });
            await this.ledger.postDocument(config, documentId, trx);
            return this.audit.record({
                action: 'void',
                subject: config.documentKind,
                subjectId: documentId,
                number: before.number ?? before.reference,
                before: (0, tradePresenters_1.presentDocument)(config, before),
                index: true,
            }, trx);
        }), async () => (0, tradePresenters_1.presentDocument)(config, await this.get(config, documentId)));
        const voided = await this.get(config, documentId);
        await this.audit.finish(logged, (0, tradePresenters_1.presentDocument)(config, voided));
        return voided;
    }
    async get(config, documentId) {
        await this.rowOrThrow(config, documentId);
        return (await this.views(config, [documentId])).get(documentId);
    }
    async list(config, query) {
        const page = Math.max(1, Number(query.page) || 1);
        const pageSize = Math.min(Math.max(1, Number(query.pageSize) || 50), trade_constants_1.DOCUMENT_LIST_MAX_PAGE_SIZE);
        const knex = this.tenantKnex();
        const statuses = query.status
            ? query.status
                .split(',')
                .map((status) => config.credit
                ? (Object.entries(trade_constants_1.CREDIT_STATUSES).find(([, own]) => own === status)?.[0] ?? status)
                : status)
            : null;
        const scope = () => {
            const paidBy = knex(`${TradeLedger_service_1.ALLOCATIONS_TABLE} as a`)
                .join(`${TradeLedger_service_1.PAYMENTS_TABLE} as p`, 'p.id', 'a.payment_id')
                .whereRaw('?? = ??', ['a.document_id', 'd.id'])
                .whereNull('p.deleted_at')
                .select(knex.raw('COALESCE(SUM(??), 0)', ['a.amount']));
            const applied = knex(`${TradeLedger_service_1.APPLICATIONS_TABLE} as c`)
                .whereRaw('?? = ??', [
                config.credit ? 'c.source_id' : 'c.document_id',
                'd.id',
            ])
                .whereNull('c.deleted_at')
                .select(knex.raw('COALESCE(SUM(??), 0)', ['c.amount']));
            if (config.credit)
                applied.where('c.source_kind', config.documentKind);
            const paid = knex.raw('(?) + (?)', [paidBy, applied]);
            const documents = knex(`${TradeLedger_service_1.DOCUMENTS_TABLE} as d`)
                .where('d.kind', config.documentKind)
                .select('d.id as id', 'd.posted_on as postedOn', 'd.amount as amount', 'd.voided_at as voidedAt', knex.raw('? as ??', [paid, 'paid']));
            if (query.from)
                documents.where('d.posted_on', '>=', (0, timestamps_1.toPlainDate)(query.from));
            if (query.to)
                documents.where('d.posted_on', '<=', (0, timestamps_1.toPlainDate)(query.to));
            if (query.partyId !== undefined) {
                documents.where('d.party_id', Number(query.partyId));
            }
            if (query.externalId !== undefined) {
                documents.whereIn('d.id', knex('ext_external_ids')
                    .where({
                    kind: config.documentKind,
                    live: 1,
                    externalId: query.externalId,
                })
                    .whereNull('deletedAt')
                    .select('recordId'));
            }
            const listed = knex.from(documents.as('x'));
            if (statuses) {
                listed.whereIn(knex.raw(`CASE WHEN ?? IS NOT NULL THEN 'voided'
                  WHEN ?? = 0 OR (?? > 0 AND ?? - ?? = 0) THEN 'paid'
                  WHEN ?? > 0 THEN 'partially_paid'
                  ELSE 'open' END`, [
                    'x.voidedAt',
                    'x.amount',
                    'x.amount',
                    'x.amount',
                    'x.paid',
                    'x.paid',
                ]), statuses);
            }
            return listed;
        };
        const [{ total }] = await scope().count({ total: '*' });
        const rows = await scope()
            .orderBy([
            { column: 'x.postedOn', order: 'asc' },
            { column: 'x.id', order: 'asc' },
        ])
            .limit(pageSize)
            .offset((page - 1) * pageSize)
            .select('x.id as id');
        const ids = rows.map((row) => Number(row.id));
        const views = await this.views(config, ids);
        return {
            data: ids.map((id) => views.get(id)),
            pagination: { total: Number(total), page, pageSize },
        };
    }
    async rowOrThrow(config, documentId, trx) {
        let row = null;
        if (Number.isInteger(documentId)) {
            const query = (trx ?? this.tenantKnex())(TradeLedger_service_1.DOCUMENTS_TABLE)
                .where({ id: documentId, kind: config.documentKind })
                .first();
            row = await (trx ? query.forUpdate() : query);
        }
        if (!row) {
            throw new ServiceError_1.ServiceError(config.errors.documentNotFound, `The ${config.nouns.document} was not found.`, { [config.idKeys.document]: documentId }, common_1.HttpStatus.NOT_FOUND);
        }
        return row;
    }
    async views(config, documentIds) {
        const views = new Map();
        for (const run of (0, chunks_1.chunks)(documentIds)) {
            (await this.viewsOf(config, run)).forEach((view, id) => views.set(id, view));
        }
        return views;
    }
    async viewsOf(config, documentIds) {
        const views = new Map();
        if (documentIds.length === 0)
            return views;
        const knex = this.tenantKnex();
        const kind = config.documentKind;
        const [documents, lines, externalIds, metadata, allocations, applications] = await Promise.all([
            knex(TradeLedger_service_1.DOCUMENTS_TABLE).where({ kind }).whereIn('id', documentIds),
            this.lines.listMany(config.lineKind, documentIds),
            this.externalIds.findExternalIds(kind, documentIds),
            this.metadata.getMany(kind, documentIds),
            knex(`${TradeLedger_service_1.ALLOCATIONS_TABLE} as a`)
                .join(`${TradeLedger_service_1.PAYMENTS_TABLE} as p`, 'p.id', 'a.payment_id')
                .whereIn('a.document_id', documentIds)
                .where('p.kind', config.paymentKind)
                .whereNull('p.deleted_at')
                .orderBy(['p.paid_on', 'a.id'])
                .select('a.id as id', 'a.document_id as documentId', 'a.payment_id as paymentId', 'a.amount as amount', 'p.paid_on as paidOn'),
            config.credit
                ? this.applications.fromSources(kind, documentIds)
                : this.applications.toDocuments(documentIds),
        ]);
        const allLines = [...lines.values()].flat();
        const lineIds = allLines.map((line) => line.id);
        const [lineMetadata, tracking, briefs, parties, payments] = await Promise.all([
            this.metadata.getMany(config.lineKind, lineIds),
            this.tracking.ofLines(lineIds),
            this.accounts.briefs(allLines.map((line) => line.accountId)),
            this.parties.views(config.partyKind, documents.map((document) => Number(document.partyId))),
            this.paymentViews.payments(config, allocations.map((a) => Number(a.paymentId))),
        ]);
        documents.forEach((document) => {
            const id = Number(document.id);
            const amount = (0, money_1.toCents)(String(document.amount));
            const own = allocations.filter((a) => Number(a.documentId) === id);
            const applied = applications.filter((a) => (config.credit ? a.sourceId : a.documentId) === id);
            const paid = [...own, ...applied].reduce((sum, a) => sum + (0, money_1.toCents)(String(a.amount)), 0n);
            const settled = amount - paid === 0n && own.length + applied.length > 0;
            views.set(id, {
                kind,
                opening: Boolean(document.opening),
                id,
                externalId: externalIds.get(id) ?? null,
                status: (0, trade_constants_1.documentStatus)(amount, paid, Boolean(document.voidedAt)),
                postedOn: document.postedOn,
                dueOn: document.dueOn ?? null,
                terms: document.terms ?? null,
                paidOn: settled
                    ? [
                        ...own.map((a) => a.paidOn),
                        ...applied.map((a) => a.appliedOn),
                    ]
                        .sort()
                        .pop()
                    : null,
                voidedAt: document.voidedAt ?? null,
                version: Number(document.version),
                number: document.number ?? null,
                reference: document.reference ?? null,
                note: document.note ?? null,
                metadata: metadata.get(id) ?? null,
                amount: (0, money_1.fromCents)(amount),
                balance: (0, money_1.fromCents)(document.voidedAt ? 0n : amount - paid),
                party: parties.get(Number(document.partyId)) ?? null,
                entries: (lines.get(id) ?? []).map((line) => ({
                    id: line.id,
                    externalId: line.externalId,
                    accountId: line.accountId,
                    account: briefs.get(line.accountId) ?? null,
                    item: line.item,
                    description: line.description,
                    rate: line.rate,
                    quantity: line.quantity,
                    amount: (0, money_1.fromCents)((0, money_1.toCents)(line.amount ?? '0')),
                    metadata: lineMetadata.get(line.id) ?? null,
                    tracking: (tracking.get(line.id) ?? []).map((t) => ({
                        id: t.id,
                        category: t.category,
                        option: t.option,
                        optionName: t.optionName,
                    })),
                })),
                payments: own.map((a) => ({
                    id: Number(a.id),
                    paymentId: Number(a.paymentId),
                    amount: (0, money_1.fromCents)((0, money_1.toCents)(String(a.amount))),
                    payment: payments.get(Number(a.paymentId)),
                })),
                applications: applied,
                createdAt: (0, TradePaymentViews_service_1.toIso)(document.createdAt),
                updatedAt: (0, TradePaymentViews_service_1.toIso)(document.updatedAt),
            });
        });
        return views;
    }
    async prepare(config, input, opening, carried = []) {
        const partyKind = config.partyKind;
        const hasId = input.partyId !== null && input.partyId !== undefined;
        const hasExternalId = Boolean(input.partyExternalId);
        const { party } = config.nouns;
        if (hasId === hasExternalId) {
            throw new ServiceError_1.ServiceError(config.errors.partyRequired, `A ${config.nouns.document} names its ${party} by ${party}_id or by ${party}_external_id, one of the two.`);
        }
        let partyId = null;
        if (hasId) {
            partyId = (await this.parties.get(partyKind, input.partyId)).id;
        }
        else if (!config.partyMadeOnSight) {
            partyId = await this.parties.findByExternalId(partyKind, input.partyExternalId);
            if (partyId === null) {
                this.parties.notFound(partyKind, {
                    externalId: input.partyExternalId,
                });
            }
        }
        const entries = input.entries ?? [];
        await this.accounts.assertPostable(entries.map((e) => e.accountId));
        const resolved = await this.tracking.resolve(entries.flatMap((entry) => entry.tracking ?? []), carried);
        const postedOn = (0, timestamps_1.toPlainDate)(input.postedOn);
        const { booksStartOn } = await this.accounts.ledgerDefaults();
        if (opening && (!booksStartOn || postedOn > booksStartOn)) {
            throw new ServiceError_1.ServiceError(trade_constants_1.TRADE_ERRORS.OPENING_DOCUMENT_AFTER_START, booksStartOn
                ? `An opening ${config.nouns.document} is dated on or before the day the books start, which is ${booksStartOn}.`
                : `The books have no start day, so they take no opening ${config.nouns.document}.`, { postedOn, booksStartOn });
        }
        if (!opening && booksStartOn && postedOn <= booksStartOn) {
            throw new ServiceError_1.ServiceError(trade_constants_1.TRADE_ERRORS.DOCUMENT_BEFORE_BOOKS_START, `The ${config.nouns.document} is dated on or before the day the books start, which is ${booksStartOn}. One still open on that day is brought in as an opening ${config.nouns.document}.`, { postedOn, booksStartOn });
        }
        const lines = entries.map((entry) => {
            const quantity = entry.quantity ?? '1';
            return {
                externalId: entry.externalId ?? null,
                accountId: entry.accountId,
                item: entry.item ?? null,
                description: entry.description ?? null,
                rate: entry.rate,
                quantity,
                cents: (0, money_1.lineCents)(entry.rate, quantity),
                metadata: entry.metadata ?? null,
                tracking: (entry.tracking ?? []).map((t) => resolved.get(this.tracking.key(t))),
            };
        });
        const amount = lines.reduce((sum, line) => sum + line.cents, 0n);
        const within = (cents) => cents <= LedgerPostings_service_1.POSTING_MAX_CENTS && cents >= -LedgerPostings_service_1.POSTING_MAX_CENTS;
        if (!within(amount) || lines.some((line) => !within(line.cents))) {
            throw new ServiceError_1.ServiceError(LedgerPostings_service_1.POSTING_ERRORS.AMOUNT_TOO_LARGE, `An amount is larger than the ledger holds, which is ${(0, money_1.fromCents)(LedgerPostings_service_1.POSTING_MAX_CENTS)}.`, { max: (0, money_1.fromCents)(LedgerPostings_service_1.POSTING_MAX_CENTS) });
        }
        if (amount < 0n) {
            throw new ServiceError_1.ServiceError(config.errors.amountNegative, `The ${config.nouns.document} would total ${(0, money_1.fromCents)(amount)}; it may not total less than zero.`, { amount: (0, money_1.fromCents)(amount) });
        }
        return {
            input,
            opening,
            postedOn,
            dueOn: input.terms === DUE_ON_RECEIPT
                ? postedOn
                : input.dueOn
                    ? (0, timestamps_1.toPlainDate)(input.dueOn)
                    : null,
            amount,
            partyId,
            lines,
        };
    }
    async write(config, documentId, prepared, number, trx, expectedVersion) {
        const { input } = prepared;
        const kind = config.documentKind;
        const old = documentId === null
            ? null
            : await this.rowOrThrow(config, documentId, trx);
        const partyId = prepared.partyId ??
            (await this.parties.ensure(config.partyKind, input.partyExternalId, trx));
        let settled = false;
        if (old) {
            this.assertNotVoided(config, old);
            const paid = await this.ledger.paidOn(config, documentId, trx);
            if (paid > 0n) {
                await this.assertBooksUnchanged(config, old, prepared, partyId, paid, trx);
                settled = true;
            }
            await this.lock.assertOpen([await this.ledger.entryDay(prepared), await this.ledger.entryDay(old)], trx);
        }
        await this.lock.assertOpen([await this.ledger.entryDay(prepared)], trx);
        const columns = {
            partyId,
            postedOn: prepared.postedOn,
            dueOn: prepared.dueOn,
            terms: input.terms ?? null,
            reference: input.reference ?? null,
            note: input.note ?? null,
            number: number ?? old?.number ?? null,
            amount: (0, money_1.fromCents)(prepared.amount),
            updatedAt: trx.fn.now(),
        };
        let id = documentId;
        if (old) {
            await (0, versions_1.raiseVersion)(trx, TradeLedger_service_1.DOCUMENTS_TABLE, { id }, expectedVersion);
            await trx(TradeLedger_service_1.DOCUMENTS_TABLE).where({ id }).update(columns);
        }
        else {
            [id] = await trx(TradeLedger_service_1.DOCUMENTS_TABLE).insert({
                kind,
                opening: prepared.opening,
                ...columns,
                createdAt: trx.fn.now(),
            });
        }
        await this.writeLines(config, id, prepared, trx, settled);
        await this.metadata.set(kind, id, input.metadata ?? null, trx);
        if (old && input.externalId !== undefined) {
            const current = await this.externalIds.findExternalId(kind, id, trx);
            if (current === null && input.externalId) {
                await this.externalIds.attach(kind, id, input.externalId, trx);
            }
            else if (current !== null && current !== (input.externalId ?? null)) {
                throw new ServiceError_1.ServiceError(LedgerExt_constants_1.ERRORS.EXTERNAL_ID_FIXED, 'The external id of a record cannot be changed or removed.', { externalId: current });
            }
        }
        if (old) {
            const { version: _version, ...held } = input;
            await this.externalIds.rehash(kind, id, (externalId) => ({ ...held, externalId }), trx);
        }
        await this.ledger.postDocument(config, id, trx);
        if (old) {
            await this.ledger.repostPaymentsOf(config, id, trx);
        }
        return id;
    }
    async assertBooksUnchanged(config, old, prepared, partyId, paid, trx) {
        const lines = await this.lines.list(config.lineKind, Number(old.id), trx);
        const changed = [];
        if (prepared.postedOn !== old.postedOn)
            changed.push('posted_on');
        if (partyId !== Number(old.partyId))
            changed.push(config.nouns.party);
        if (lines.length !== prepared.lines.length ||
            lines.some((line, n) => line.accountId !== prepared.lines[n].accountId ||
                (0, money_1.toCents)(line.amount ?? '0') !== prepared.lines[n].cents)) {
            changed.push('entries');
        }
        if (changed.length === 0)
            return;
        const { document, settlements } = config.nouns;
        throw new ServiceError_1.ServiceError(config.errors.editHasSettlements, `The ${document} has ${settlements}, so its day, its ${config.nouns.party} and the accounts and amounts of its lines cannot change. Remove the ${settlements} first.`, {
            [config.idKeys.document]: Number(old.id),
            paid: (0, money_1.fromCents)(paid),
            changed,
        });
    }
    async writeLines(config, documentId, prepared, trx, byPlace = false) {
        const lineKind = config.lineKind;
        const existing = await this.lines.list(lineKind, documentId, trx);
        const idByExternalId = new Map();
        existing.forEach((line) => {
            if (line.externalId && !idByExternalId.has(line.externalId)) {
                idByExternalId.set(line.externalId, line.id);
            }
        });
        const stored = await this.lines.replace(lineKind, documentId, prepared.lines.map((line, n) => {
            const keptId = byPlace
                ? existing[n].id
                : line.externalId
                    ? idByExternalId.get(line.externalId)
                    : undefined;
            if (line.externalId)
                idByExternalId.delete(line.externalId);
            return {
                id: keptId,
                externalId: line.externalId,
                description: line.description,
                accountId: line.accountId,
                item: line.item,
                rate: line.rate,
                quantity: line.quantity,
                amount: (0, money_1.fromCents)(line.cents),
            };
        }), trx);
        const storedIds = new Set(stored.map((line) => line.id));
        const removedIds = existing
            .map((line) => line.id)
            .filter((id) => !storedIds.has(id));
        await this.metadata.remove(lineKind, removedIds, trx);
        await this.tracking.removeLineLinks(removedIds, trx);
        for (let i = 0; i < stored.length; i += 1) {
            await this.metadata.set(lineKind, stored[i].id, prepared.lines[i].metadata, trx);
            await this.tracking.setLineLinks(stored[i].id, prepared.lines[i].tracking, trx);
        }
    }
};
exports.TradeDocumentsService = TradeDocumentsService;
exports.TradeDocumentsService = TradeDocumentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, ExtUnitOfWork_service_1.ExtUnitOfWork,
        ExternalIds_service_1.ExternalIdsService,
        ExtMetadata_service_1.ExtMetadataService,
        ExtLines_service_1.ExtLinesService,
        ExtSequences_service_1.ExtSequencesService,
        LedgerAccounts_service_1.LedgerAccountsService,
        ExtTracking_service_1.ExtTrackingService,
        ExtLock_service_1.ExtLockService,
        ExtParties_service_1.ExtPartiesService,
        TradeLedger_service_1.TradeLedgerService,
        TradePaymentViews_service_1.TradePaymentViewsService,
        ExtAudit_service_1.ExtAuditService,
        CreditApplications_service_1.CreditApplicationsService])
], TradeDocumentsService);
//# sourceMappingURL=TradeDocuments.service.js.map