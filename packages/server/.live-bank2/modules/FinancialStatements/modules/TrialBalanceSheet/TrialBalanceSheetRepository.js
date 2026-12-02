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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrialBalanceSheetRepository = void 0;
const lodash_1 = require("lodash");
const Account_model_1 = require("../../../Accounts/models/Account.model");
const AccountTransaction_model_1 = require("../../../Accounts/models/AccountTransaction.model");
const common_1 = require("@nestjs/common");
const Ledger_1 = require("../../../Ledger/Ledger");
const Account_repository_1 = require("../../../Accounts/repositories/Account.repository");
const AccountingBasisService_1 = require("../../common/AccountingBasisService");
let TrialBalanceSheetRepository = class TrialBalanceSheetRepository {
    constructor() {
        this.asyncInitialize = async () => {
            await this.initBasis();
            await this.initAccounts();
            await this.initAccountsClosingTotalLedger();
        };
        this.initBasis = async () => {
            this.basis = await this.accountingBasisService.resolve(this.query.basis);
        };
        this.initAccounts = async () => {
            const accounts = await this.getAccounts();
            const accountsDepGraph = await this.accountRepository.getDependencyGraph();
            this.accountsDepGraph = accountsDepGraph;
            this.accounts = accounts;
        };
        this.initAccountsClosingTotalLedger = async () => {
            const totalByAccounts = await this.closingAccountsTotal(this.query.toDate);
            this.totalAccountsLedger = Ledger_1.Ledger.fromTransactions(totalByAccounts);
        };
        this.getAccounts = () => {
            return this.accountModel().query();
        };
        this.closingAccountsTotal = async (openingDate) => {
            return this.accountTransactionModel()
                .query()
                .onBuild((query) => {
                query.sum('credit as credit');
                query.sum('debit as debit');
                query.groupBy('accountId');
                query.select(['accountId']);
                query.modify('filterDateRange', null, openingDate);
                query.withGraphFetched('account');
                this.commonFilterBranchesQuery(query);
                query.modify('filterByBasis', this.basis);
            });
        };
        this.commonFilterBranchesQuery = (query) => {
            if (!(0, lodash_1.isEmpty)(this.query.branchesIds)) {
                query.modify('filterByBranches', this.query.branchesIds);
            }
        };
    }
    setQuery(query) {
        this.query = query;
    }
};
exports.TrialBalanceSheetRepository = TrialBalanceSheetRepository;
__decorate([
    (0, common_1.Inject)(Account_model_1.Account.name),
    __metadata("design:type", Function)
], TrialBalanceSheetRepository.prototype, "accountModel", void 0);
__decorate([
    (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name),
    __metadata("design:type", Function)
], TrialBalanceSheetRepository.prototype, "accountTransactionModel", void 0);
__decorate([
    (0, common_1.Inject)(Account_repository_1.AccountRepository),
    __metadata("design:type", Account_repository_1.AccountRepository)
], TrialBalanceSheetRepository.prototype, "accountRepository", void 0);
__decorate([
    (0, common_1.Inject)(AccountingBasisService_1.AccountingBasisService),
    __metadata("design:type", AccountingBasisService_1.AccountingBasisService)
], TrialBalanceSheetRepository.prototype, "accountingBasisService", void 0);
exports.TrialBalanceSheetRepository = TrialBalanceSheetRepository = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.TRANSIENT })
], TrialBalanceSheetRepository);
//# sourceMappingURL=TrialBalanceSheetRepository.js.map