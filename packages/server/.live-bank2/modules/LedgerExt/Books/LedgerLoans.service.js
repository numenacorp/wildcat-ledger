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
exports.LedgerLoansService = void 0;
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const ExternalIds_service_1 = require("../common/ExternalIds.service");
const ExtMetadata_service_1 = require("../common/ExtMetadata.service");
const money_1 = require("../common/money");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const LedgerAccounts_service_1 = require("../Accounts/LedgerAccounts.service");
const ExtLock_service_1 = require("../Lock/ExtLock.service");
const TradePaymentViews_service_1 = require("../Trade/TradePaymentViews.service");
const books_constants_1 = require("./books.constants");
const OpeningEntries_service_1 = require("./OpeningEntries.service");
const TABLE = 'ext_loans';
const named = (value) => value !== null && value !== undefined;
let LedgerLoansService = class LedgerLoansService {
    constructor(tenantKnex, externalIds, metadata, accounts, lock, openings) {
        this.tenantKnex = tenantKnex;
        this.externalIds = externalIds;
        this.metadata = metadata;
        this.accounts = accounts;
        this.lock = lock;
        this.openings = openings;
    }
    async create(dto) {
        const funding = await this.openings.prepareFunding(dto.funding);
        const money = (value) => named(value) ? (0, money_1.fromCents)((0, money_1.toCents)(value)) : null;
        const { recordId, replayed } = await this.externalIds.createOnce({
            kind: LedgerExt_constants_1.ExtRecordKind.Loan,
            externalId: dto.externalId ?? undefined,
            body: dto,
            create: async (trx) => {
                if (funding)
                    await this.lock.assertOpen([funding.postedOn], trx);
                const accountId = await this.accounts.createWithin({
                    name: dto.name,
                    accountType: 'long-term-liability',
                    parentAccountId: await this.accounts.rootOf('liability', trx),
                }, trx);
                const [id] = await trx(TABLE).insert({
                    name: dto.name,
                    loanType: dto.loanType,
                    originationDate: dto.originationDate ?? null,
                    originalPrincipal: money(dto.originalPrincipal),
                    creditLimit: money(dto.creditLimit),
                    loanTermMonths: dto.loanTermMonths ?? null,
                    accountId,
                    createdAt: trx.fn.now(),
                    updatedAt: trx.fn.now(),
                });
                await this.metadata.set(LedgerExt_constants_1.ExtRecordKind.Loan, id, dto.metadata ?? null, trx);
                if (funding) {
                    await this.openings.post({
                        source: 'loan',
                        sourceId: id,
                        accountId,
                        cents: -funding.cents,
                        postedOn: funding.postedOn,
                        againstAccountId: funding.againstAccountId,
                    }, trx);
                }
                return id;
            },
            read: async (id) => id,
        });
        return { loan: await this.get(recordId), replayed };
    }
    async get(loanId) {
        const row = Number.isInteger(loanId)
            ? await this.tenantKnex()(TABLE).where({ id: loanId }).first()
            : null;
        if (!row) {
            throw new ServiceError_1.ServiceError(books_constants_1.BOOKS_ERRORS.LOAN_NOT_FOUND, 'The loan was not found.', { loanId }, common_1.HttpStatus.NOT_FOUND);
        }
        return (await this.views([loanId]))[0];
    }
    async list(query) {
        const { page, pageSize } = (0, books_constants_1.paging)(query);
        const knex = this.tenantKnex();
        const [{ total }] = await knex(TABLE).count({ total: '*' });
        const rows = await knex(TABLE)
            .orderBy('id')
            .limit(pageSize)
            .offset((page - 1) * pageSize)
            .select('id');
        return {
            data: await this.views(rows.map((row) => Number(row.id))),
            pagination: { total: Number(total), page, pageSize },
        };
    }
    async views(loanIds) {
        if (loanIds.length === 0)
            return [];
        const kind = LedgerExt_constants_1.ExtRecordKind.Loan;
        const knex = this.tenantKnex();
        const rows = await knex(TABLE).whereIn('id', loanIds);
        const accountIds = rows.map((row) => Number(row.accountId));
        const [externalIds, metadata, briefs, openings, sums] = await Promise.all([
            this.externalIds.findExternalIds(kind, loanIds),
            this.metadata.getMany(kind, loanIds),
            this.accounts.briefs(accountIds),
            this.openings.list('loan', loanIds),
            knex('accounts_transactions')
                .whereIn('accountId', accountIds)
                .where((q) => q.whereNull('basis').orWhere('basis', 'accrual'))
                .groupBy('accountId')
                .select('accountId')
                .sum({ debit: 'debit', credit: 'credit' }),
        ]);
        const openingOf = new Map(openings.map((row) => [row.sourceId, row]));
        const balanceOf = new Map(sums.map((row) => [
            Number(row.accountId),
            (0, money_1.toCents)(String(row.credit ?? 0)) - (0, money_1.toCents)(String(row.debit ?? 0)),
        ]));
        const rowById = new Map(rows.map((row) => [Number(row.id), row]));
        return loanIds
            .filter((id) => rowById.has(id))
            .map((id) => {
            const row = rowById.get(id);
            const opening = openingOf.get(id);
            const money = (value) => named(value) ? (0, money_1.fromCents)((0, money_1.toCents)(String(value))) : null;
            return {
                id,
                externalId: externalIds.get(id) ?? null,
                name: row.name,
                loanType: row.loanType,
                originationDate: row.originationDate ?? null,
                originalPrincipal: money(row.originalPrincipal),
                creditLimit: money(row.creditLimit),
                loanTermMonths: named(row.loanTermMonths)
                    ? Number(row.loanTermMonths)
                    : null,
                metadata: metadata.get(id) ?? null,
                account: briefs.get(Number(row.accountId)) ?? null,
                balance: (0, money_1.fromCents)(balanceOf.get(Number(row.accountId)) ?? 0n),
                funding: this.openings.fundingView(opening, -1),
                createdAt: (0, TradePaymentViews_service_1.toIso)(row.createdAt),
            };
        });
    }
};
exports.LedgerLoansService = LedgerLoansService;
exports.LedgerLoansService = LedgerLoansService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, ExternalIds_service_1.ExternalIdsService,
        ExtMetadata_service_1.ExtMetadataService,
        LedgerAccounts_service_1.LedgerAccountsService,
        ExtLock_service_1.ExtLockService,
        OpeningEntries_service_1.OpeningEntriesService])
], LedgerLoansService);
//# sourceMappingURL=LedgerLoans.service.js.map