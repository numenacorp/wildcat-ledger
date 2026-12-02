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
exports.TradePaymentsService = void 0;
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const ExtAudit_service_1 = require("../common/ExtAudit.service");
const ExtUnitOfWork_service_1 = require("../common/ExtUnitOfWork.service");
const ExternalIds_service_1 = require("../common/ExternalIds.service");
const ExtMetadata_service_1 = require("../common/ExtMetadata.service");
const money_1 = require("../common/money");
const timestamps_1 = require("../common/timestamps");
const versions_1 = require("../common/versions");
const LedgerAccounts_service_1 = require("../Accounts/LedgerAccounts.service");
const ExtLock_service_1 = require("../Lock/ExtLock.service");
const CreditApplications_service_1 = require("./CreditApplications.service");
const ExtParties_service_1 = require("./ExtParties.service");
const TradeLedger_service_1 = require("./TradeLedger.service");
const TradePaymentViews_service_1 = require("./TradePaymentViews.service");
const tradePresenters_1 = require("./tradePresenters");
const trade_constants_1 = require("./trade.constants");
let TradePaymentsService = class TradePaymentsService {
    constructor(tenantKnex, uow, externalIds, metadata, accounts, lock, parties, ledger, views, audit, applications) {
        this.tenantKnex = tenantKnex;
        this.uow = uow;
        this.externalIds = externalIds;
        this.metadata = metadata;
        this.accounts = accounts;
        this.lock = lock;
        this.parties = parties;
        this.ledger = ledger;
        this.views = views;
        this.audit = audit;
        this.applications = applications;
    }
    async create(config, input) {
        const kind = config.paymentKind;
        const describe = async (id) => ({
            state: 'live',
            version: Number((await this.rowOrThrow(config, id)).version),
        });
        if (input.externalId) {
            const held = await this.externalIds.findRecordId(kind, input.externalId);
            if (held !== null) {
                await this.externalIds.createOnce({
                    kind,
                    externalId: input.externalId,
                    body: input,
                    describe,
                    create: async () => held,
                    read: async (id) => id,
                });
                return {
                    payment: await this.get(config, held),
                    created: false,
                    replayed: true,
                };
            }
        }
        await this.check(config, input);
        let logged = null;
        const { recordId, created, replayed } = await this.externalIds.createOnce({
            kind,
            externalId: input.externalId,
            body: input,
            describe,
            create: async (trx) => {
                const id = await this.write(config, null, input, trx);
                logged = await this.audit.record({
                    action: 'create',
                    subject: kind,
                    subjectId: id,
                    number: input.reference ?? null,
                    index: true,
                }, trx);
                return id;
            },
            read: async (id) => id,
        });
        const payment = await this.get(config, recordId);
        if (!created)
            return { payment, created, replayed };
        await this.audit.finish(logged, (0, tradePresenters_1.presentPayment)(config, payment));
        return { payment, created, replayed };
    }
    async get(config, paymentId) {
        const row = await this.rowOrThrow(config, paymentId);
        if (row.deletedAt)
            this.notFound(config, paymentId);
        return (await this.views.payments(config, [paymentId])).get(paymentId);
    }
    async list(config, query) {
        const page = Math.max(1, Number(query.page) || 1);
        const pageSize = Math.min(Math.max(1, Number(query.pageSize) || 50), trade_constants_1.DOCUMENT_LIST_MAX_PAGE_SIZE);
        const knex = this.tenantKnex();
        const kind = config.paymentKind;
        const scope = () => {
            const payments = knex(`${TradeLedger_service_1.PAYMENTS_TABLE} as p`)
                .where('p.kind', kind)
                .whereNull('p.deleted_at');
            if (query.partyId !== undefined) {
                payments.where('p.party_id', Number(query.partyId));
            }
            if (query.unapplied === 'true') {
                const parts = knex(`${TradeLedger_service_1.ALLOCATIONS_TABLE} as a`)
                    .whereRaw('?? = ??', ['a.payment_id', 'p.id'])
                    .select(knex.raw('COALESCE(SUM(??), 0)', ['a.amount']));
                const applied = knex(`${TradeLedger_service_1.APPLICATIONS_TABLE} as c`)
                    .whereRaw('?? = ??', ['c.source_id', 'p.id'])
                    .where('c.source_kind', kind)
                    .whereNull('c.deleted_at')
                    .select(knex.raw('COALESCE(SUM(??), 0)', ['c.amount']));
                payments.whereRaw('?? > (?) + (?)', ['p.amount', parts, applied]);
            }
            return payments;
        };
        const [{ total }] = await scope().count({ total: '*' });
        const rows = await scope()
            .orderBy([
            { column: 'p.paid_on', order: 'asc' },
            { column: 'p.id', order: 'asc' },
        ])
            .limit(pageSize)
            .offset((page - 1) * pageSize)
            .select('p.id as id');
        const ids = rows.map((row) => Number(row.id));
        const views = await this.views.payments(config, ids);
        return {
            data: ids.map((id) => views.get(id)),
            pagination: { total: Number(total), page, pageSize },
        };
    }
    async delete(config, paymentId, expected) {
        const found = await this.rowOrThrow(config, paymentId);
        if (found.deletedAt && !config.deletedPaymentStillAnswers) {
            this.notFound(config, paymentId);
        }
        const version = found.deletedAt ? undefined : (0, versions_1.requireVersion)(expected);
        const before = found.deletedAt
            ? null
            : (await this.views.payments(config, [paymentId])).get(paymentId);
        await (0, versions_1.refusingStale)(() => this.uow.withTransaction(async (trx) => {
            const payment = await this.rowOrThrow(config, paymentId, trx);
            if (payment.deletedAt)
                return;
            await (0, versions_1.raiseVersion)(trx, TradeLedger_service_1.PAYMENTS_TABLE, { id: paymentId }, version);
            await this.raiseDocuments(paymentId, trx);
            await this.lock.assertOpen([payment.paidOn], trx);
            await this.applications.removeOfPayment(config, paymentId, trx);
            await trx(TradeLedger_service_1.PAYMENTS_TABLE).where({ id: paymentId }).update({
                deletedAt: new Date().toISOString(),
                updatedAt: trx.fn.now(),
            });
            await this.ledger.postPayment(config, paymentId, trx);
            await this.externalIds.markDeleted(config.paymentKind, paymentId, trx);
            await this.audit.record({
                action: 'delete',
                subject: config.paymentKind,
                subjectId: paymentId,
                number: before?.reference ?? null,
                before: (0, tradePresenters_1.presentPayment)(config, before),
                index: true,
            }, trx);
        }), async () => (0, tradePresenters_1.presentPayment)(config, await this.get(config, paymentId)));
        return (await this.views.payments(config, [paymentId])).get(paymentId);
    }
    async raiseDocuments(paymentId, trx) {
        const rows = await trx(TradeLedger_service_1.ALLOCATIONS_TABLE)
            .where({ paymentId })
            .whereNotNull('documentId')
            .distinct('documentId');
        for (const row of rows) {
            await (0, versions_1.raiseVersion)(trx, TradeLedger_service_1.DOCUMENTS_TABLE, { id: Number(row.documentId) });
        }
    }
    async check(config, input) {
        const amount = (0, money_1.toCents)(input.amount);
        const allocated = (input.allocations ?? []).reduce((sum, allocation) => sum + (0, money_1.toCents)(allocation.amount), 0n);
        if (amount < allocated) {
            throw new ServiceError_1.ServiceError(config.errors.paymentAmountBelowAllocations, `The payment of ${(0, money_1.fromCents)(amount)} is less than the ${(0, money_1.fromCents)(allocated)} it allocates.`, { amount: (0, money_1.fromCents)(amount), allocated: (0, money_1.fromCents)(allocated) });
        }
        const parts = input.allocations ?? [];
        const named = (value) => value !== null && value !== undefined;
        const unclear = parts.findIndex((part) => named(part.documentId) === named(part.accountId));
        if (unclear !== -1) {
            throw new ServiceError_1.ServiceError(trade_constants_1.TRADE_ERRORS.ALLOCATION_NAMES_ONE_TARGET, `A part of a payment names a ${config.nouns.document} or an account, and not both.`, { index: unclear });
        }
        await this.accounts.assertPostable([
            input.accountId,
            input.redemptionAccountId,
            ...parts.map((part) => part.accountId),
        ].filter((id) => id !== null && id !== undefined));
        const partyNamed = input.partyId !== null && input.partyId !== undefined;
        if (config.paymentNamesParty && !partyNamed) {
            throw new ServiceError_1.ServiceError(config.errors.partyRequired, `A payment names its ${config.nouns.party} by ${config.nouns.party}_id.`);
        }
        if (partyNamed) {
            await this.parties.get(config.partyKind, input.partyId);
        }
    }
    async write(config, paymentId, input, trx) {
        const { document } = config.nouns;
        const old = paymentId === null ? null : await this.rowOrThrow(config, paymentId, trx);
        const parts = (input.allocations ?? []).map((allocation, i) => ({
            index: i + 1,
            documentId: allocation.documentId ?? null,
            accountId: allocation.accountId ?? null,
            memo: allocation.memo ?? null,
            cents: (0, money_1.toCents)(allocation.amount),
        }));
        const allocations = parts.filter((part) => part.documentId !== null);
        const documentIds = [...new Set(allocations.map((a) => a.documentId))].sort((a, b) => a - b);
        const documents = documentIds.length
            ? await trx(TradeLedger_service_1.DOCUMENTS_TABLE)
                .where({ kind: config.documentKind })
                .whereIn('id', documentIds)
                .orderBy('id')
                .forUpdate()
            : [];
        const documentById = new Map(documents.map((row) => [Number(row.id), row]));
        const missing = documentIds.filter((id) => !documentById.has(id));
        if (missing.length > 0) {
            throw new ServiceError_1.ServiceError(config.errors.paymentDocumentNotFound, `A ${document} the payment allocates to was not found.`, { [config.idKeys.documents]: missing });
        }
        for (const documentId of documentIds) {
            const row = documentById.get(documentId);
            if (config.paymentNamesParty && Number(row.partyId) !== input.partyId) {
                throw new ServiceError_1.ServiceError(trade_constants_1.TRADE_ERRORS.PAYMENT_INVOICE_OF_ANOTHER_CUSTOMER, `The payment allocates to an ${document} of another ${config.nouns.party}.`, { [config.idKeys.document]: documentId });
            }
            if (row.voidedAt) {
                throw new ServiceError_1.ServiceError(config.errors.voided, `The ${document} is voided and cannot be paid.`, { [config.idKeys.document]: documentId });
            }
            const paying = allocations
                .filter((a) => a.documentId === documentId)
                .reduce((sum, a) => sum + a.cents, 0n);
            const owed = (0, money_1.toCents)(String(row.amount)) -
                (await this.ledger.paidOn(config, documentId, trx, paymentId ?? undefined));
            if (paying > owed) {
                throw new ServiceError_1.ServiceError(config.errors.allocationExceedsBalance, `The payment allocates ${(0, money_1.fromCents)(paying)} to a ${document} that owes ${(0, money_1.fromCents)(owed)}.`, {
                    [config.idKeys.document]: documentId,
                    allocated: (0, money_1.fromCents)(paying),
                    balance: (0, money_1.fromCents)(owed),
                });
            }
        }
        let partyId = input.partyId ?? null;
        const unapplied = (0, money_1.toCents)(input.amount) - parts.reduce((sum, part) => sum + part.cents, 0n);
        if (unapplied > 0n && partyId === null) {
            const owners = [
                ...new Set(documents.map((row) => Number(row.partyId))),
            ];
            if (owners.length !== 1) {
                throw new ServiceError_1.ServiceError(config.errors.partyRequired, `A ${config.nouns.payment} that leaves money unapplied names its ${config.nouns.party} by ${config.nouns.party}_id.`, { unapplied: (0, money_1.fromCents)(unapplied) });
            }
            [partyId] = owners;
        }
        const paidOn = (0, timestamps_1.toPlainDate)(input.paidOn);
        await this.lock.assertOpen([paidOn, ...(old ? [old.paidOn] : [])], trx);
        const columns = {
            paidOn,
            method: input.method ?? null,
            processor: input.processor ?? null,
            amount: (0, money_1.fromCents)((0, money_1.toCents)(input.amount)),
            accountId: input.accountId ?? null,
            redemptionAccountId: input.redemptionAccountId ?? null,
            partyId,
            reference: input.reference ?? null,
            note: input.note ?? null,
            updatedAt: trx.fn.now(),
        };
        let id = paymentId;
        if (old) {
            await trx(TradeLedger_service_1.PAYMENTS_TABLE).where({ id }).update(columns);
            await trx(TradeLedger_service_1.ALLOCATIONS_TABLE).where({ paymentId: id }).delete();
        }
        else {
            [id] = await trx(TradeLedger_service_1.PAYMENTS_TABLE).insert({
                kind: config.paymentKind,
                ...columns,
                createdAt: trx.fn.now(),
            });
        }
        for (const part of parts) {
            await trx(TradeLedger_service_1.ALLOCATIONS_TABLE).insert({
                paymentId: id,
                documentId: part.documentId,
                accountId: part.accountId,
                memo: part.documentId === null ? part.memo : null,
                index: part.index,
                amount: (0, money_1.fromCents)(part.cents),
                lines: JSON.stringify(part.documentId === null
                    ? []
                    : await this.ledger.sharedSnapshot(config, part.documentId, part.cents, trx)),
            });
        }
        await this.metadata.set(config.paymentKind, id, input.metadata ?? null, trx);
        await this.ledger.postPayment(config, id, trx);
        await this.raiseDocuments(id, trx);
        return id;
    }
    async rowOrThrow(config, paymentId, trx) {
        let row = null;
        if (Number.isInteger(paymentId)) {
            const query = (trx ?? this.tenantKnex())(TradeLedger_service_1.PAYMENTS_TABLE)
                .where({ id: paymentId, kind: config.paymentKind })
                .first();
            row = await (trx ? query.forUpdate() : query);
        }
        if (!row)
            this.notFound(config, paymentId);
        return row;
    }
    notFound(config, paymentId) {
        throw new ServiceError_1.ServiceError(config.errors.paymentNotFound, `The ${config.nouns.payment} was not found.`, { [config.idKeys.payment]: paymentId }, common_1.HttpStatus.NOT_FOUND);
    }
};
exports.TradePaymentsService = TradePaymentsService;
exports.TradePaymentsService = TradePaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, ExtUnitOfWork_service_1.ExtUnitOfWork,
        ExternalIds_service_1.ExternalIdsService,
        ExtMetadata_service_1.ExtMetadataService,
        LedgerAccounts_service_1.LedgerAccountsService,
        ExtLock_service_1.ExtLockService,
        ExtParties_service_1.ExtPartiesService,
        TradeLedger_service_1.TradeLedgerService,
        TradePaymentViews_service_1.TradePaymentViewsService,
        ExtAudit_service_1.ExtAuditService,
        CreditApplications_service_1.CreditApplicationsService])
], TradePaymentsService);
//# sourceMappingURL=TradePayments.service.js.map