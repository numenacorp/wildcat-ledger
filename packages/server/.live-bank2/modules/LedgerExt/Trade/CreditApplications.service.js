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
exports.CreditApplicationsService = void 0;
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const ExtAudit_service_1 = require("../common/ExtAudit.service");
const ExtUnitOfWork_service_1 = require("../common/ExtUnitOfWork.service");
const ExternalIds_service_1 = require("../common/ExternalIds.service");
const money_1 = require("../common/money");
const versions_1 = require("../common/versions");
const ExtLock_service_1 = require("../Lock/ExtLock.service");
const TradeLedger_service_1 = require("./TradeLedger.service");
const trade_config_1 = require("./trade.config");
const trade_constants_1 = require("./trade.constants");
const KIND = LedgerExt_constants_1.ExtRecordKind.CreditApplication;
const toIso = (value) => value ? new Date(value).toISOString() : null;
const SOURCES = {
    [LedgerExt_constants_1.ExtRecordKind.BillPayment]: trade_config_1.BILLS,
    [LedgerExt_constants_1.ExtRecordKind.PaymentReceived]: trade_config_1.INVOICES,
    [LedgerExt_constants_1.ExtRecordKind.VendorCredit]: trade_config_1.VENDOR_CREDITS,
    [LedgerExt_constants_1.ExtRecordKind.CreditNote]: trade_config_1.CREDIT_NOTES,
};
let CreditApplicationsService = class CreditApplicationsService {
    constructor(tenantKnex, uow, externalIds, lock, ledger, audit) {
        this.tenantKnex = tenantKnex;
        this.uow = uow;
        this.externalIds = externalIds;
        this.lock = lock;
        this.ledger = ledger;
        this.audit = audit;
    }
    async apply(source, input, current) {
        const sourceKind = this.sourceKind(source.config);
        const { version: _version, ...sent } = input;
        const body = { ...sent, sourceKind, sourceId: source.id };
        const describe = async (id) => {
            const row = await this.rowOrThrow(id);
            return {
                state: 'live',
                version: row.deletedAt ? null : Number(row.version),
            };
        };
        if (input.externalId) {
            const held = await this.externalIds.findRecordId(KIND, input.externalId);
            if (held !== null) {
                await this.externalIds.createOnce({
                    kind: KIND,
                    externalId: input.externalId,
                    body,
                    describe,
                    create: async () => held,
                    read: async (id) => id,
                });
                return { application: await this.get(held), replayed: true };
            }
        }
        const version = (0, versions_1.requireVersion)(input.version);
        const cents = (0, money_1.toCents)(input.amount);
        if (cents <= 0n) {
            throw new ServiceError_1.ServiceError(trade_constants_1.TRADE_ERRORS.APPLICATION_AMOUNT_NOT_POSITIVE, 'An application is of an amount above zero.', { amount: (0, money_1.fromCents)(cents) });
        }
        let logged = null;
        const { recordId, created, replayed } = await (0, versions_1.refusingStale)(() => this.externalIds.createOnce({
            kind: KIND,
            externalId: input.externalId,
            body,
            describe,
            create: async (trx) => {
                const id = await this.write(source, input, cents, version, trx);
                logged = await this.audit.record({ action: 'create', subject: KIND, subjectId: id, index: true }, trx);
                return id;
            },
            read: async (id) => id,
        }), current);
        const application = await this.get(recordId);
        if (created)
            await this.audit.finish(logged, application);
        return { application, replayed };
    }
    async get(id) {
        return this.view(await this.rowOrThrow(id));
    }
    async delete(id, expected) {
        const found = await this.rowOrThrow(id);
        if (found.deletedAt)
            return this.view(found);
        const version = (0, versions_1.requireVersion)(expected);
        const before = await this.view(found);
        await (0, versions_1.refusingStale)(() => this.uow.withTransaction(async (trx) => {
            const row = await this.rowOrThrow(id, trx);
            if (row.deletedAt)
                return;
            await (0, versions_1.raiseVersion)(trx, TradeLedger_service_1.APPLICATIONS_TABLE, { id }, version);
            await this.lock.assertOpen([row.appliedOn], trx);
            await this.remove(row, trx);
            await this.repost(row.sourceKind, Number(row.sourceId), trx);
            await this.audit.record({
                action: 'delete',
                subject: KIND,
                subjectId: id,
                before,
                index: true,
            }, trx);
        }), () => this.get(id));
        return this.get(id);
    }
    async removeOfPayment(config, paymentId, trx) {
        const rows = await trx(TradeLedger_service_1.APPLICATIONS_TABLE)
            .where({ sourceKind: config.paymentKind, sourceId: paymentId })
            .whereNull('deleted_at')
            .orderBy('id')
            .forUpdate();
        await this.lock.assertOpen(rows.map((row) => row.appliedOn), trx);
        for (const row of rows)
            await this.remove(row, trx);
    }
    async fromSources(sourceKind, sourceIds) {
        if (sourceIds.length === 0)
            return [];
        return this.views(await this.tenantKnex()(TradeLedger_service_1.APPLICATIONS_TABLE)
            .where({ sourceKind })
            .whereIn('sourceId', sourceIds)
            .whereNull('deleted_at')
            .orderBy(['applied_on', 'id']));
    }
    async toDocuments(documentIds) {
        if (documentIds.length === 0)
            return [];
        return this.views(await this.tenantKnex()(TradeLedger_service_1.APPLICATIONS_TABLE)
            .whereIn('documentId', documentIds)
            .whereNull('deleted_at')
            .orderBy(['applied_on', 'id']));
    }
    sourceKind(config) {
        return config.credit ? config.documentKind : config.paymentKind;
    }
    async write(source, input, cents, version, trx) {
        const { config } = source;
        const target = config.credit ? config.appliesTo : config;
        const sourceKind = this.sourceKind(config);
        const documentId = Number(input.documentId);
        const missing = (of, payment, id) => {
            throw new ServiceError_1.ServiceError(payment ? of.errors.paymentNotFound : of.errors.documentNotFound, `The ${payment ? of.nouns.payment : of.nouns.document} was not found.`, { [payment ? of.idKeys.payment : of.idKeys.document]: id }, common_1.HttpStatus.NOT_FOUND);
        };
        const documentIds = [
            ...new Set(config.credit ? [source.id, documentId] : [documentId]),
        ].filter(Number.isInteger);
        const payment = config.credit
            ? null
            : Number.isInteger(source.id)
                ? await trx(TradeLedger_service_1.PAYMENTS_TABLE)
                    .where({ id: source.id, kind: config.paymentKind })
                    .forUpdate()
                    .first()
                : null;
        const documents = documentIds.length
            ? await trx(TradeLedger_service_1.DOCUMENTS_TABLE)
                .whereIn('id', documentIds)
                .orderBy('id')
                .forUpdate()
            : [];
        const find = (id, kind) => documents.find((row) => Number(row.id) === id && row.kind === kind);
        const credit = config.credit ? find(source.id, config.documentKind) : null;
        const document = find(documentId, target.documentKind);
        if (config.credit ? !credit : !payment || payment.deletedAt) {
            missing(config, !config.credit, source.id);
        }
        if (!document)
            missing(target, false, documentId);
        for (const [row, of] of [
            [credit, config],
            [document, target],
        ]) {
            if (row?.voidedAt) {
                throw new ServiceError_1.ServiceError(of.errors.voided, `The ${of.nouns.document} is voided and takes no application.`, { [of.idKeys.document]: Number(row.id) });
            }
        }
        const from = credit ?? payment;
        if (from.partyId === null ||
            from.partyId === undefined ||
            Number(from.partyId) !== Number(document.partyId)) {
            throw new ServiceError_1.ServiceError(trade_constants_1.TRADE_ERRORS.APPLICATION_OF_ANOTHER_PARTY, `The ${target.nouns.document} is of another ${target.nouns.party}.`, { [target.idKeys.document]: documentId });
        }
        const unapplied = credit
            ? (0, money_1.toCents)(String(credit.amount)) -
                (await this.ledger.paidOn(config, source.id, trx))
            : await this.unappliedOfPayment(payment, trx);
        if (cents > unapplied) {
            throw new ServiceError_1.ServiceError(trade_constants_1.TRADE_ERRORS.APPLICATION_EXCEEDS_UNAPPLIED, `The application of ${(0, money_1.fromCents)(cents)} is more than the ${(0, money_1.fromCents)(unapplied)} left unapplied.`, { amount: (0, money_1.fromCents)(cents), unapplied: (0, money_1.fromCents)(unapplied) });
        }
        const owed = (0, money_1.toCents)(String(document.amount)) -
            (await this.ledger.paidOn(target, documentId, trx));
        if (cents > owed) {
            throw new ServiceError_1.ServiceError(target.errors.allocationExceedsBalance, `The application of ${(0, money_1.fromCents)(cents)} is to a ${target.nouns.document} that owes ${(0, money_1.fromCents)(owed)}.`, {
                [target.idKeys.document]: documentId,
                allocated: (0, money_1.fromCents)(cents),
                balance: (0, money_1.fromCents)(owed),
            });
        }
        const sourceDay = credit ? credit.postedOn : payment.paidOn;
        const appliedOn = sourceDay > document.postedOn ? sourceDay : document.postedOn;
        await this.lock.assertOpen([appliedOn], trx);
        await (0, versions_1.raiseVersion)(trx, credit ? TradeLedger_service_1.DOCUMENTS_TABLE : TradeLedger_service_1.PAYMENTS_TABLE, { id: source.id }, version);
        await (0, versions_1.raiseVersion)(trx, TradeLedger_service_1.DOCUMENTS_TABLE, { id: documentId });
        const [id] = await trx(TradeLedger_service_1.APPLICATIONS_TABLE).insert({
            sourceKind,
            sourceId: source.id,
            documentId,
            amount: (0, money_1.fromCents)(cents),
            appliedOn,
            lines: JSON.stringify(await this.ledger.sharedSnapshot(target, documentId, cents, trx)),
            sourceLines: credit
                ? JSON.stringify(await this.ledger.sharedSnapshot(config, source.id, cents, trx))
                : null,
            createdAt: trx.fn.now(),
            updatedAt: trx.fn.now(),
        });
        await this.repost(sourceKind, source.id, trx);
        return id;
    }
    async unappliedOfPayment(payment, trx) {
        const sum = (rows) => rows.reduce((total, row) => total + (0, money_1.toCents)(String(row.amount)), 0n);
        const parts = await trx(TradeLedger_service_1.ALLOCATIONS_TABLE)
            .where({ paymentId: payment.id })
            .select('amount as amount');
        const applied = await trx(TradeLedger_service_1.APPLICATIONS_TABLE)
            .where({ sourceKind: payment.kind, sourceId: payment.id })
            .whereNull('deleted_at')
            .select('amount as amount');
        return (0, money_1.toCents)(String(payment.amount)) - sum(parts) - sum(applied);
    }
    async remove(row, trx) {
        const id = Number(row.id);
        const payment = row.sourceKind === LedgerExt_constants_1.ExtRecordKind.BillPayment ||
            row.sourceKind === LedgerExt_constants_1.ExtRecordKind.PaymentReceived;
        await trx(TradeLedger_service_1.APPLICATIONS_TABLE).where({ id }).update({
            deletedAt: new Date().toISOString(),
            updatedAt: trx.fn.now(),
        });
        await (0, versions_1.raiseVersion)(trx, payment ? TradeLedger_service_1.PAYMENTS_TABLE : TradeLedger_service_1.DOCUMENTS_TABLE, {
            id: Number(row.sourceId),
        });
        await (0, versions_1.raiseVersion)(trx, TradeLedger_service_1.DOCUMENTS_TABLE, { id: Number(row.documentId) });
        await this.externalIds.markDeleted(KIND, id, trx);
    }
    async repost(sourceKind, sourceId, trx) {
        const config = SOURCES[sourceKind];
        if (config.credit)
            await this.ledger.postDocument(config, sourceId, trx);
        else
            await this.ledger.postPayment(config, sourceId, trx);
    }
    async rowOrThrow(id, trx) {
        let row = null;
        if (Number.isInteger(id)) {
            const query = (trx ?? this.tenantKnex())(TradeLedger_service_1.APPLICATIONS_TABLE)
                .where({ id })
                .first();
            row = await (trx ? query.forUpdate() : query);
        }
        if (!row) {
            throw new ServiceError_1.ServiceError(trade_constants_1.TRADE_ERRORS.CREDIT_APPLICATION_NOT_FOUND, 'The credit application was not found.', { applicationId: id }, common_1.HttpStatus.NOT_FOUND);
        }
        return row;
    }
    async view(row) {
        return (await this.views([row]))[0];
    }
    async views(rows) {
        const live = rows
            .filter((row) => !row.deletedAt)
            .map((row) => Number(row.id));
        const externalIds = await this.externalIds.findExternalIds(KIND, live);
        return Promise.all(rows.map(async (row) => {
            const id = Number(row.id);
            return {
                id,
                externalId: row.deletedAt
                    ? await this.externalIds.findLastExternalId(KIND, id)
                    : (externalIds.get(id) ?? null),
                version: Number(row.version),
                sourceKind: row.sourceKind,
                sourceId: Number(row.sourceId),
                documentId: Number(row.documentId),
                amount: (0, money_1.fromCents)((0, money_1.toCents)(String(row.amount))),
                appliedOn: row.appliedOn,
                deletedAt: row.deletedAt ?? null,
                createdAt: toIso(row.createdAt),
            };
        }));
    }
};
exports.CreditApplicationsService = CreditApplicationsService;
exports.CreditApplicationsService = CreditApplicationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, ExtUnitOfWork_service_1.ExtUnitOfWork,
        ExternalIds_service_1.ExternalIdsService,
        ExtLock_service_1.ExtLockService,
        TradeLedger_service_1.TradeLedgerService,
        ExtAudit_service_1.ExtAuditService])
], CreditApplicationsService);
//# sourceMappingURL=CreditApplications.service.js.map