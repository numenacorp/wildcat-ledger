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
exports.BalanceSheetRepository = void 0;
const common_1 = require("@nestjs/common");
const function_1 = require("fp-ts/function");
const A = require("fp-ts/Array");
const Eq_1 = require("fp-ts/Eq");
const lodash_1 = require("lodash");
const BalanceSheet_types_1 = require("./BalanceSheet.types");
const BalanceSheetQuery_1 = require("./BalanceSheetQuery");
const FinancialDatePeriods_1 = require("../../common/FinancialDatePeriods");
const BalanceSheetRepositoryNetIncome_1 = require("./BalanceSheetRepositoryNetIncome");
const Ledger_1 = require("../../../Ledger/Ledger");
const transform_to_map_by_1 = require("../../../../utils/transform-to-map-by");
const Account_model_1 = require("../../../Accounts/models/Account.model");
const AccountTransaction_model_1 = require("../../../Accounts/models/AccountTransaction.model");
const AccountingBasisService_1 = require("../../common/AccountingBasisService");
let BalanceSheetRepository = class BalanceSheetRepository extends (0, function_1.flow)(FinancialDatePeriods_1.FinancialDatePeriods, BalanceSheetRepositoryNetIncome_1.BalanceSheetRepositoryNetIncome)(class {
}) {
    constructor() {
        super(...arguments);
        this.getAccountsIdsIncludingChildren = (accountId) => {
            const childrenAccountIds = this.accountsGraph.dependenciesOf(accountId);
            return A.uniq(Eq_1.eqNumber)([...childrenAccountIds, accountId]);
        };
        this.transactionsGroupType = BalanceSheet_types_1.IAccountTransactionsGroupBy.Month;
        this.asyncInitialize = async (query) => {
            this.setQuery(query);
            await this.initBasis();
            await this.initAccounts();
            await this.initAccountsGraph();
            await this.initAccountsTotalLedger();
            if (this.query.isDatePeriodsColumnsType()) {
                await this.initTotalDatePeriods();
            }
            if (this.query.isPreviousYearActive()) {
                await this.initTotalPreviousYear();
            }
            if (this.query.isPreviousYearActive() &&
                this.query.isDatePeriodsColumnsType()) {
                await this.initPeriodsPreviousYear();
            }
            if (this.query.isPreviousPeriodActive()) {
                await this.initTotalPreviousPeriod();
            }
            if (this.query.isPreviousPeriodActive() &&
                this.query.isDatePeriodsColumnsType()) {
                await this.initPeriodsPreviousPeriod();
            }
            await this.asyncInitializeNetIncome();
        };
        this.initAccounts = async () => {
            const accounts = await this.getAccounts();
            this.accounts = accounts;
            this.accountsByType = (0, transform_to_map_by_1.transformToMapBy)(accounts, 'accountType');
            this.accountsByParentType = (0, transform_to_map_by_1.transformToMapBy)(accounts, 'accountParentType');
        };
        this.initBasis = async () => {
            this.basis = await this.accountingBasisService.resolve(this.query.basis);
        };
        this.initAccountsGraph = async () => {
            this.accountsGraph = this.accountModel().toDependencyGraph(this.accounts);
        };
        this.initAccountsTotalLedger = async () => {
            const totalByAccount = await this.closingAccountsTotal(this.query.toDate);
            this.totalAccountsLedger = Ledger_1.Ledger.fromTransactions(totalByAccount);
        };
        this.initTotalDatePeriods = async () => {
            const periodsByAccount = await this.accountsDatePeriods(this.query.fromDate, this.query.toDate, this.transactionsGroupType);
            const periodsOpeningByAccount = await this.closingAccountsTotal(this.query.fromDate);
            this.periodsAccountsLedger = Ledger_1.Ledger.fromTransactions(periodsByAccount);
            this.periodsOpeningAccountLedger = Ledger_1.Ledger.fromTransactions(periodsOpeningByAccount);
        };
        this.initTotalPreviousYear = async () => {
            const PYTotalsByAccounts = await this.closingAccountsTotal(this.query.PYToDate);
            this.PYTotalAccountsLedger = Ledger_1.Ledger.fromTransactions(PYTotalsByAccounts);
        };
        this.initPeriodsPreviousYear = async () => {
            const PYPeriodsBYAccounts = await this.accountsDatePeriods(this.query.PYFromDate, this.query.PYToDate, this.transactionsGroupType);
            const periodsOpeningByAccount = await this.closingAccountsTotal(this.query.PYFromDate);
            this.PYPeriodsAccountsLedger = Ledger_1.Ledger.fromTransactions(PYPeriodsBYAccounts);
            this.PYPeriodsOpeningAccountLedger = Ledger_1.Ledger.fromTransactions(periodsOpeningByAccount);
        };
        this.initTotalPreviousPeriod = async () => {
            const PPTotalsByAccounts = await this.closingAccountsTotal(this.query.PPToDate);
            this.PPTotalAccountsLedger = Ledger_1.Ledger.fromTransactions(PPTotalsByAccounts);
        };
        this.initPeriodsPreviousPeriod = async () => {
            const PPPeriodsBYAccounts = await this.accountsDatePeriods(this.query.PPFromDate, this.query.PPToDate, this.transactionsGroupType);
            const periodsOpeningByAccount = await this.closingAccountsTotal(this.query.PPFromDate);
            this.PPPeriodsAccountsLedger = Ledger_1.Ledger.fromTransactions(PPPeriodsBYAccounts);
            this.PPPeriodsOpeningAccountLedger = Ledger_1.Ledger.fromTransactions(periodsOpeningByAccount);
        };
        this.getAccounts = () => {
            return this.accountModel().query();
        };
        this.accountsDatePeriods = async (fromDate, toDate, datePeriodsType) => {
            return this.accountTransactionModel()
                .query()
                .onBuild((query) => {
                query.sum('credit as credit');
                query.sum('debit as debit');
                query.groupBy('accountId');
                query.select(['accountId']);
                query.modify('groupByDateFormat', datePeriodsType);
                query.modify('filterDateRange', fromDate, toDate);
                query.withGraphFetched('account');
                this.commonFilterBranchesQuery(query);
                query.modify('filterByBasis', this.basis);
            });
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
        this.query = new BalanceSheetQuery_1.BalanceSheetQuery(query);
        this.transactionsGroupType = this.getGroupByFromDisplayColumnsBy(this.query.displayColumnsBy);
    }
};
exports.BalanceSheetRepository = BalanceSheetRepository;
__decorate([
    (0, common_1.Inject)(Account_model_1.Account.name),
    __metadata("design:type", Function)
], BalanceSheetRepository.prototype, "accountModel", void 0);
__decorate([
    (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name),
    __metadata("design:type", Function)
], BalanceSheetRepository.prototype, "accountTransactionModel", void 0);
__decorate([
    (0, common_1.Inject)(AccountingBasisService_1.AccountingBasisService),
    __metadata("design:type", AccountingBasisService_1.AccountingBasisService)
], BalanceSheetRepository.prototype, "accountingBasisService", void 0);
exports.BalanceSheetRepository = BalanceSheetRepository = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.TRANSIENT })
], BalanceSheetRepository);
//# sourceMappingURL=BalanceSheetRepository.js.map