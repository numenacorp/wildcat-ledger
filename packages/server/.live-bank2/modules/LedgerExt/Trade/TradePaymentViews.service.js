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
exports.TradePaymentViewsService = exports.toIso = void 0;
const common_1 = require("@nestjs/common");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const ExternalIds_service_1 = require("../common/ExternalIds.service");
const ExtMetadata_service_1 = require("../common/ExtMetadata.service");
const money_1 = require("../common/money");
const LedgerAccounts_service_1 = require("../Accounts/LedgerAccounts.service");
const CreditApplications_service_1 = require("./CreditApplications.service");
const ExtParties_service_1 = require("./ExtParties.service");
const TradeLedger_service_1 = require("./TradeLedger.service");
const toIso = (value) => value ? new Date(value).toISOString() : null;
exports.toIso = toIso;
let TradePaymentViewsService = class TradePaymentViewsService {
    constructor(tenantKnex, externalIds, metadata, accounts, parties, applications) {
        this.tenantKnex = tenantKnex;
        this.externalIds = externalIds;
        this.metadata = metadata;
        this.accounts = accounts;
        this.parties = parties;
        this.applications = applications;
    }
    async payments(config, paymentIds) {
        const ids = [...new Set(paymentIds)];
        const views = new Map();
        if (ids.length === 0)
            return views;
        const kind = config.paymentKind;
        const knex = this.tenantKnex();
        const [payments, allocations, externalIds, metadata, applications] = await Promise.all([
            knex(TradeLedger_service_1.PAYMENTS_TABLE).where({ kind }).whereIn('id', ids),
            knex(TradeLedger_service_1.ALLOCATIONS_TABLE)
                .whereIn('paymentId', ids)
                .orderBy(['paymentId', 'index']),
            this.externalIds.findExternalIds(kind, ids),
            this.metadata.getMany(kind, ids),
            this.applications.fromSources(kind, ids),
        ]);
        const present = (value) => value !== null && value !== undefined;
        const [briefs, parties] = await Promise.all([
            this.accounts.briefs(payments
                .flatMap((p) => [p.accountId, p.redemptionAccountId])
                .filter(present)
                .map(Number)),
            this.parties.views(config.partyKind, payments
                .map((p) => p.partyId)
                .filter(present)
                .map(Number)),
        ]);
        for (const payment of payments) {
            const id = Number(payment.id);
            const deleted = Boolean(payment.deletedAt);
            const applied = applications.filter((a) => a.sourceId === id);
            const used = [
                ...allocations.filter((a) => Number(a.paymentId) === id),
                ...applied,
            ].reduce((sum, a) => sum + (0, money_1.toCents)(String(a.amount)), 0n);
            views.set(id, {
                id,
                externalId: deleted
                    ? await this.externalIds.findLastExternalId(kind, id)
                    : (externalIds.get(id) ?? null),
                version: Number(payment.version),
                paidOn: payment.paidOn,
                method: payment.method ?? null,
                processor: payment.processor ?? null,
                amount: (0, money_1.fromCents)((0, money_1.toCents)(String(payment.amount))),
                unapplied: (0, money_1.fromCents)(deleted ? 0n : (0, money_1.toCents)(String(payment.amount)) - used),
                account: present(payment.accountId)
                    ? (briefs.get(Number(payment.accountId)) ?? null)
                    : null,
                redemptionAccount: present(payment.redemptionAccountId)
                    ? (briefs.get(Number(payment.redemptionAccountId)) ?? null)
                    : null,
                party: present(payment.partyId)
                    ? (parties.get(Number(payment.partyId)) ?? null)
                    : null,
                reference: payment.reference ?? null,
                note: payment.note ?? null,
                metadata: metadata.get(id) ?? null,
                allocations: deleted
                    ? []
                    : allocations
                        .filter((a) => Number(a.paymentId) === id)
                        .sort((a, b) => Number(a.documentId === null) - Number(b.documentId === null))
                        .map((a) => ({
                        id: Number(a.id),
                        documentId: a.documentId === null ? null : Number(a.documentId),
                        accountId: a.accountId === null ? null : Number(a.accountId),
                        memo: a.memo ?? null,
                        amount: (0, money_1.fromCents)((0, money_1.toCents)(String(a.amount))),
                    })),
                applications: applied,
                createdAt: (0, exports.toIso)(payment.createdAt),
            });
        }
        return views;
    }
};
exports.TradePaymentViewsService = TradePaymentViewsService;
exports.TradePaymentViewsService = TradePaymentViewsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, ExternalIds_service_1.ExternalIdsService,
        ExtMetadata_service_1.ExtMetadataService,
        LedgerAccounts_service_1.LedgerAccountsService,
        ExtParties_service_1.ExtPartiesService,
        CreditApplications_service_1.CreditApplicationsService])
], TradePaymentViewsService);
//# sourceMappingURL=TradePaymentViews.service.js.map