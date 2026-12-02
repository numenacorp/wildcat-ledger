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
exports.LedegrAccountsStorage = void 0;
const async = require("async");
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const Account_model_1 = require("../Accounts/models/Account.model");
const Account_repository_1 = require("../Accounts/repositories/Account.repository");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
const Ledger_1 = require("./Ledger");
let LedegrAccountsStorage = class LedegrAccountsStorage {
    constructor(tenancyContext, accountRepository, accountModel) {
        this.tenancyContext = tenancyContext;
        this.accountRepository = accountRepository;
        this.accountModel = accountModel;
        this.getDependantsAccountsIds = (accountsIds, depGraph) => {
            const depAccountsIds = [];
            accountsIds.forEach((accountId) => {
                const depAccountIds = depGraph.dependantsOf(accountId);
                depAccountsIds.push(accountId, ...depAccountIds);
            });
            return (0, lodash_1.uniq)(depAccountsIds);
        };
        this.findDependantsAccountsIds = async (accountsIds, trx) => {
            const accountsGraph = await this.accountRepository.getDependencyGraph(null, trx);
            return this.getDependantsAccountsIds(accountsIds, accountsGraph);
        };
        this.saveAccountsBalance = async (ledger, trx) => {
            const balanceLedger = ledger.filter(Ledger_1.isEntryAffectingBalance);
            const saveAccountsBalanceQueue = async.queue(this.saveAccountBalanceTask, 10);
            const effectedAccountsIds = balanceLedger.getAccountsIds();
            const dependAccountsIds = await this.findDependantsAccountsIds(effectedAccountsIds, trx);
            await Promise.all(dependAccountsIds.map((accountId) => saveAccountsBalanceQueue.pushAsync({
                ledger: balanceLedger,
                accountId,
                trx,
            })));
        };
        this.saveAccountBalanceTask = async (task) => {
            const { ledger, accountId, trx } = task;
            await this.saveAccountBalanceFromLedger(ledger, accountId, trx);
        };
        this.saveAccountBalanceFromLedger = async (ledger, accountId, trx) => {
            const account = await this.accountModel().query(trx).findById(accountId);
            const accountLedger = ledger.whereAccountId(accountId);
            const tenant = await this.tenancyContext.getTenant(true);
            const isAccountForeign = account.currencyCode !== tenant.metadata?.baseCurrency;
            const closingBalance = isAccountForeign
                ? accountLedger
                    .whereCurrencyCode(account.currencyCode)
                    .getForeignClosingBalance()
                : accountLedger.getClosingBalance();
            await this.saveAccountBalance(accountId, closingBalance, trx);
        };
        this.saveAccountBalance = async (accountId, change, trx) => {
            await this.accountModel()
                .query(trx)
                .findById(accountId)
                .whereNull('amount')
                .patch({ amount: 0 });
            await this.accountModel()
                .query(trx)
                .changeAmount({ id: accountId }, 'amount', change);
        };
    }
};
exports.LedegrAccountsStorage = LedegrAccountsStorage;
exports.LedegrAccountsStorage = LedegrAccountsStorage = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext,
        Account_repository_1.AccountRepository, Function])
], LedegrAccountsStorage);
//# sourceMappingURL=LedgetAccountStorage.service.js.map