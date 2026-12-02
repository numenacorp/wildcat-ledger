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
exports.ProfitLossSheetRepository = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const function_1 = require("fp-ts/function");
const A = require("fp-ts/Array");
const lodash_2 = require("lodash");
const transform_to_map_by_1 = require("../../../../utils/transform-to-map-by");
const ProfitLossSheetQuery_1 = require("./ProfitLossSheetQuery");
const Ledger_1 = require("../../../Ledger/Ledger");
const BalanceSheet_types_1 = require("../BalanceSheet/BalanceSheet.types");
const Account_model_1 = require("../../../Accounts/models/Account.model");
const FinancialDatePeriods_1 = require("../../common/FinancialDatePeriods");
const AccountTransaction_model_1 = require("../../../Accounts/models/AccountTransaction.model");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const AccountingBasisService_1 = require("../../common/AccountingBasisService");
let ProfitLossSheetRepository = class ProfitLossSheetRepository extends (0, function_1.flow)(FinancialDatePeriods_1.FinancialDatePeriods)(class {
}) {
    constructor() {
        super(...arguments);
        this.getAccountsIdsIncludingChildren = (accountId) => {
            const childrenAccountIds = this.accountsGraph.dependenciesOf(accountId);
            return [...new Set([...childrenAccountIds, accountId])];
        };
        this.transactionsGroupType = BalanceSheet_types_1.IAccountTransactionsGroupBy.Month;
        this.asyncInitialize = async () => {
            await this.initBaseCurrency();
            await this.initBasis();
            await this.initAccounts();
            await this.initAccountsGraph();
            await this.initAccountsTotalLedger();
            if (this.query.isDatePeriodsColumnsType()) {
                await this.initTotalDatePeriods();
            }
            if (this.query.isPreviousPeriodActive()) {
                await this.initTotalPreviousPeriod();
            }
            if (this.query.isPreviousPeriodActive() &&
                this.query.isDatePeriodsColumnsType()) {
                await this.initPeriodsPreviousPeriod();
            }
            if (this.query.isPreviousYearActive()) {
                await this.initTotalPreviousYear();
            }
            if (this.query.isPreviousYearActive() &&
                this.query.isDatePeriodsColumnsType()) {
                await this.initPeriodsPreviousYear();
            }
        };
        this.initAccounts = async () => {
            const accounts = await this.getAccounts();
            this.accounts = accounts;
            this.accountsByType = (0, transform_to_map_by_1.transformToMapBy)(accounts, 'accountType');
        };
        this.initAccountsGraph = async () => {
            this.accountsGraph = this.accountModel().toDependencyGraph(this.accounts);
        };
        this.initAccountsTotalLedger = async () => {
            const totalByAccount = await this.accountsTotal(this.query.query.fromDate, this.query.query.toDate);
            this.totalAccountsLedger = Ledger_1.Ledger.fromTransactions(totalByAccount);
        };
        this.initTotalDatePeriods = async () => {
            const periodsByAccount = await this.accountsDatePeriods(this.query.query.fromDate, this.query.query.toDate, this.transactionsGroupType);
            this.periodsAccountsLedger = Ledger_1.Ledger.fromTransactions(periodsByAccount);
        };
        this.initTotalPreviousPeriod = async () => {
            const PPTotalsByAccounts = await this.accountsTotal(this.query.PPFromDate, this.query.PPToDate);
            this.PPTotalAccountsLedger = Ledger_1.Ledger.fromTransactions(PPTotalsByAccounts);
        };
        this.initPeriodsPreviousPeriod = async () => {
            const periodsByAccount = await this.accountsDatePeriods(this.query.PPFromDate, this.query.PPToDate, this.transactionsGroupType);
            this.PPPeriodsAccountsLedger = Ledger_1.Ledger.fromTransactions(periodsByAccount);
        };
        this.initTotalPreviousYear = async () => {
            const PYTotalsByAccounts = await this.accountsTotal(this.query.PYFromDate, this.query.PYToDate);
            this.PYTotalAccountsLedger = Ledger_1.Ledger.fromTransactions(PYTotalsByAccounts);
        };
        this.initPeriodsPreviousYear = async () => {
            const periodsByAccount = await this.accountsDatePeriods(this.query.PYFromDate, this.query.PYToDate, this.transactionsGroupType);
            this.PYPeriodsAccountsLedger = Ledger_1.Ledger.fromTransactions(periodsByAccount);
        };
        this.accountsTotal = async (fromDate, toDate) => {
            return this.accountTransactionModel()
                .query()
                .onBuild((query) => {
                query.sum('credit as credit');
                query.sum('debit as debit');
                query.groupBy('accountId');
                query.select(['accountId']);
                query.modify('filterDateRange', fromDate, toDate);
                query.withGraphFetched('account');
                this.commonFilterBranchesQuery(query);
                query.modify('filterByBasis', this.basis);
            });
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
        this.commonFilterBranchesQuery = (query) => {
            if (!(0, lodash_2.isEmpty)(this.query.query.branchesIds)) {
                query.modify('filterByBranches', this.query.query.branchesIds);
            }
        };
        this.getAccounts = () => {
            return this.accountModel().query();
        };
        this.getAccountsByType = (type) => {
            return A.flatten(A.map((accountType) => this.accountsByType.get(accountType) ?? [])((0, lodash_1.castArray)(type)));
        };
    }
    setFilter(query) {
        this.query = new ProfitLossSheetQuery_1.ProfitLossSheetQuery(query);
        this.transactionsGroupType = this.getGroupByFromDisplayColumnsBy(this.query.displayColumnsBy);
    }
    async initBasis() {
        this.basis = await this.accountingBasisService.resolve(this.query.basis);
    }
    async initBaseCurrency() {
        const metadata = await this.tenancyContext.getTenantMetadata();
        this.baseCurrency = metadata.baseCurrency;
    }
};
exports.ProfitLossSheetRepository = ProfitLossSheetRepository;
__decorate([
    (0, common_1.Inject)(Account_model_1.Account.name),
    __metadata("design:type", Function)
], ProfitLossSheetRepository.prototype, "accountModel", void 0);
__decorate([
    (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name),
    __metadata("design:type", Function)
], ProfitLossSheetRepository.prototype, "accountTransactionModel", void 0);
__decorate([
    (0, common_1.Inject)(TenancyContext_service_1.TenancyContext),
    __metadata("design:type", TenancyContext_service_1.TenancyContext)
], ProfitLossSheetRepository.prototype, "tenancyContext", void 0);
__decorate([
    (0, common_1.Inject)(AccountingBasisService_1.AccountingBasisService),
    __metadata("design:type", AccountingBasisService_1.AccountingBasisService)
], ProfitLossSheetRepository.prototype, "accountingBasisService", void 0);
exports.ProfitLossSheetRepository = ProfitLossSheetRepository = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.TRANSIENT })
], ProfitLossSheetRepository);
//# sourceMappingURL=ProfitLossSheetRepository.js.map