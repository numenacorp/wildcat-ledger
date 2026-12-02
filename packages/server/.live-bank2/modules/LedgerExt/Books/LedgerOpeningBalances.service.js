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
exports.LedgerOpeningBalancesService = void 0;
const common_1 = require("@nestjs/common");
const ServiceError_1 = require("../../Items/ServiceError");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const AccountType_utils_1 = require("../../Accounts/utils/AccountType.utils");
const ExtUnitOfWork_service_1 = require("../common/ExtUnitOfWork.service");
const money_1 = require("../common/money");
const timestamps_1 = require("../common/timestamps");
const LedgerAccounts_service_1 = require("../Accounts/LedgerAccounts.service");
const ExtAccountTree_service_1 = require("../Accounts/ExtAccountTree.service");
const ExtLock_service_1 = require("../Lock/ExtLock.service");
const books_constants_1 = require("./books.constants");
const OpeningEntries_service_1 = require("./OpeningEntries.service");
let LedgerOpeningBalancesService = class LedgerOpeningBalancesService {
    constructor(tenantKnex, uow, accounts, tree, lock, openings) {
        this.tenantKnex = tenantKnex;
        this.uow = uow;
        this.accounts = accounts;
        this.tree = tree;
        this.lock = lock;
        this.openings = openings;
    }
    async import(dto) {
        const postedOn = (0, timestamps_1.toPlainDate)(dto.postedOn);
        const nodes = await this.tree.list();
        const blank = (value) => value === null || value === undefined || value.trim() === '';
        const lower = (value) => value.trim().toLowerCase();
        const seen = new Set();
        const rows = dto.balances.map((row, index) => {
            const matches = nodes.filter((node) => blank(row.code)
                ? !blank(row.name) && lower(node.name) === lower(row.name)
                : node.code !== null && lower(node.code) === lower(row.code));
            if (matches.length !== 1) {
                throw new ServiceError_1.ServiceError(books_constants_1.BOOKS_ERRORS.OPENING_ACCOUNT_NOT_FOUND, blank(row.code)
                    ? `Opening balance ${index + 1} names no one account of the chart: "${row.name ?? ''}".`
                    : `Opening balance ${index + 1} names no account of the chart: code "${row.code}".`, { index, code: row.code ?? null, name: row.name ?? null });
            }
            const accountId = matches[0].accountId;
            if (seen.has(accountId)) {
                throw new ServiceError_1.ServiceError(books_constants_1.BOOKS_ERRORS.OPENING_ACCOUNT_NAMED_TWICE, `Opening balance ${index + 1} names an account an earlier one names.`, { index, code: row.code ?? null, name: row.name ?? null });
            }
            seen.add(accountId);
            return {
                index,
                accountId,
                cents: (0, money_1.toCents)(row.debit) - (0, money_1.toCents)(row.credit),
            };
        });
        await this.accounts.assertPostable(rows.map((row) => row.accountId));
        const control = await this.tenantKnex()('accounts')
            .whereIn('id', rows.map((row) => row.accountId))
            .whereIn('account_type', ['accounts-receivable', 'accounts-payable'])
            .select('id', 'account_type as accountType');
        if (control.length > 0) {
            const types = new Map(control.map((account) => [
                Number(account.id),
                account.accountType,
            ]));
            const row = rows.find((r) => types.has(r.accountId));
            const what = types.get(row.accountId) === 'accounts-payable'
                ? 'the payable account: bring each open bill in as an opening bill'
                : 'the receivable account: bring each open invoice in as an opening invoice';
            throw new ServiceError_1.ServiceError(books_constants_1.BOOKS_ERRORS.OPENING_CONTROL_ACCOUNT_ROW, `Opening balance ${row.index + 1} names ${what}.`, { index: row.index, accountId: row.accountId });
        }
        await this.uow.withTransaction(async (trx) => {
            const equityAccountId = await this.openings.equityAccountId(trx);
            await trx('accounts').where({ id: equityAccountId }).first().forUpdate();
            if ((await this.openings.list('import', undefined, trx)).length > 0) {
                throw new ServiceError_1.ServiceError(books_constants_1.BOOKS_ERRORS.OPENING_BALANCES_ALREADY_IMPORTED, 'Opening balances have been imported already. Delete them to import again.');
            }
            await this.lock.assertOpen([postedOn], trx);
            const shared = { equityAccountId };
            for (const { accountId, cents } of rows) {
                await this.openings.post({ source: 'import', sourceId: null, accountId, cents, postedOn }, trx, shared);
            }
        });
        return this.list();
    }
    async list() {
        const rows = await this.openings.list('import');
        if (rows.length === 0)
            return [];
        const accountIds = rows.map((row) => row.accountId);
        const [briefs, accounts] = await Promise.all([
            this.accounts.briefs(accountIds),
            this.tenantKnex()('accounts')
                .whereIn('id', accountIds)
                .select('id', 'accountType'),
        ]);
        const creditNormal = new Set(accounts
            .filter((account) => AccountType_utils_1.AccountTypesUtils.getType(account.accountType, 'normal') ===
            'credit')
            .map((account) => Number(account.id)));
        return rows.map((row) => {
            const cents = (0, money_1.toCents)(row.amount);
            return {
                account: briefs.get(row.accountId) ?? null,
                amount: (0, money_1.fromCents)(creditNormal.has(row.accountId) ? -cents : cents),
                postedOn: row.postedOn,
            };
        });
    }
    async delete() {
        await this.uow.withTransaction(async (trx) => {
            const rows = await this.openings.list('import', undefined, trx);
            if (rows.length === 0)
                return;
            await this.lock.assertOpen(rows.map((row) => row.postedOn), trx);
            await this.openings.removeAll('import', trx);
        });
    }
};
exports.LedgerOpeningBalancesService = LedgerOpeningBalancesService;
exports.LedgerOpeningBalancesService = LedgerOpeningBalancesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, ExtUnitOfWork_service_1.ExtUnitOfWork,
        LedgerAccounts_service_1.LedgerAccountsService,
        ExtAccountTree_service_1.ExtAccountTreeService,
        ExtLock_service_1.ExtLockService,
        OpeningEntries_service_1.OpeningEntriesService])
], LedgerOpeningBalancesService);
//# sourceMappingURL=LedgerOpeningBalances.service.js.map