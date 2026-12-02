"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashFlowStatementDatePeriods = void 0;
const lodash_1 = require("lodash");
const accounts_1 = require("../../../../constants/accounts");
const date_range_collection_1 = require("../../../../utils/date-range-collection");
const accum_sum_1 = require("../../../../utils/accum-sum");
const fp_1 = require("../../../../common/fp");
const CashFlowStatementDatePeriods = (Base) => class extends Base {
    constructor() {
        super(...arguments);
        this.getDatePeriodTotalMeta = (total, fromDate, toDate, overrideSettings = {}) => {
            return this.getDatePeriodMeta(total, fromDate, toDate, {
                money: true,
                ...overrideSettings,
            });
        };
        this.getDatePeriodMeta = (total, fromDate, toDate, overrideSettings) => {
            return {
                fromDate: this.getDateMeta(fromDate),
                toDate: this.getDateMeta(toDate),
                total: this.getAmountMeta(total, overrideSettings),
            };
        };
        this.getNetIncomeDateRange = (fromDate, toDate) => {
            const incomeAccountsIds = this.getAccountsIdsByType(accounts_1.ACCOUNT_ROOT_TYPE.INCOME);
            const expenseAccountsIds = this.getAccountsIdsByType(accounts_1.ACCOUNT_ROOT_TYPE.EXPENSE);
            const incomeClosingBalance = (0, accum_sum_1.accumSum)(incomeAccountsIds, (id) => this.netIncomeLedger
                .whereFromDate(fromDate)
                .whereToDate(toDate)
                .whereAccountId(id)
                .getClosingBalance());
            const expenseClosingBalance = (0, accum_sum_1.accumSum)(expenseAccountsIds, (id) => this.netIncomeLedger
                .whereToDate(toDate)
                .whereFromDate(fromDate)
                .whereAccountId(id)
                .getClosingBalance());
            const netIncome = incomeClosingBalance - expenseClosingBalance;
            return netIncome;
        };
        this.getNetIncomeDatePeriod = (dateRange) => {
            const total = this.getNetIncomeDateRange(dateRange.fromDate, dateRange.toDate);
            return this.getDatePeriodMeta(total, dateRange.fromDate, dateRange.toDate);
        };
        this.getNetIncomeDatePeriods = (_section) => {
            return this.dateRangeSet.map(this.getNetIncomeDatePeriod.bind(this));
        };
        this.assocPeriodsToNetIncomeNode = (section) => {
            const incomeDatePeriods = this.getNetIncomeDatePeriods(section);
            return (0, fp_1.assoc)('periods', incomeDatePeriods, section);
        };
        this.getAccountTotalDateRange = (node, fromDate, toDate) => {
            const closingBalance = this.ledger
                .whereFromDate(fromDate)
                .whereToDate(toDate)
                .whereAccountId(node.id)
                .getClosingBalance();
            return this.amountAdjustment(node.adjustmentType, closingBalance);
        };
        this.getAccountTotalDatePeriod = (node, fromDate, toDate) => {
            const total = this.getAccountTotalDateRange(node, fromDate, toDate);
            return this.getDatePeriodMeta(total, fromDate, toDate);
        };
        this.getAccountDatePeriods = (node) => {
            return this.getNodeDatePeriods(node, this.getAccountTotalDatePeriod.bind(this));
        };
        this.assocPeriodsToAccountNode = (node) => {
            const datePeriods = this.getAccountDatePeriods(node);
            return (0, fp_1.assoc)('periods', datePeriods, node);
        };
        this.getChildrenTotalPeriodByIndex = (node, index) => {
            return (0, lodash_1.sumBy)(node.children, `periods[${index}].total.amount`);
        };
        this.assocPeriodsToAggregateNode = (node) => {
            const datePeriods = this.getAggregateNodeDatePeriods(node);
            return (0, fp_1.assoc)('periods', datePeriods, node);
        };
        this.sectionsMapToTotalPeriod = (mappedSections, index) => {
            return (0, lodash_1.mapValues)(mappedSections, (node) => (0, lodash_1.get)(node, `periods[${index}].total.amount`) || 0);
        };
        this.getTotalEquationDatePeriods = (node, equation, nodesTable) => {
            return this.getNodeDatePeriods(node, (node, fromDate, toDate, index) => {
                const periodScope = this.sectionsMapToTotalPeriod(nodesTable, index);
                const total = this.evaluateEquation(equation, periodScope);
                return this.getDatePeriodTotalMeta(total, fromDate, toDate);
            });
        };
        this.assocTotalEquationDatePeriods = (nodesTable, equation, node) => {
            const datePeriods = this.getTotalEquationDatePeriods(node, equation, nodesTable);
            return (0, fp_1.assoc)('periods', datePeriods, node);
        };
        this.getNodeDatePeriods = (node, callback) => {
            return this.dateRangeSet.map((dateRange, index) => callback(node, dateRange.fromDate, dateRange.toDate, index));
        };
        this.getBeginningCashAccountDateRange = (node, fromDate, _toDate) => {
            const cashToDate = this.beginningCashFrom(fromDate);
            return this.cashLedger
                .whereToDate(cashToDate)
                .whereAccountId(node.id)
                .getClosingBalance();
        };
        this.getBeginningCashDatePeriod = (node, fromDate, toDate) => {
            const total = this.getBeginningCashAccountDateRange(node, fromDate, toDate);
            return this.getDatePeriodTotalMeta(total, fromDate, toDate);
        };
        this.getBeginningCashAccountPeriods = (node) => {
            return this.getNodeDatePeriods(node, this.getBeginningCashDatePeriod);
        };
        this.assocCashAtBeginningDatePeriods = (node) => {
            const datePeriods = this.getAggregateNodeDatePeriods(node);
            return (0, fp_1.assoc)('periods', datePeriods, node);
        };
        this.assocCashAtBeginningAccountDatePeriods = (node) => {
            const datePeriods = this.getBeginningCashAccountPeriods(node);
            return (0, fp_1.assoc)('periods', datePeriods, node);
        };
    }
    initDateRangeCollection() {
        this.dateRangeSet = (0, date_range_collection_1.dateRangeFromToCollection)(this.query.fromDate, this.query.toDate, this.comparatorDateType);
    }
    getChildrenTotalPeriodMetaByIndex(node, index, fromDate, toDate) {
        const total = this.getChildrenTotalPeriodByIndex(node, index);
        return this.getDatePeriodTotalMeta(total, fromDate, toDate);
    }
    getAggregateNodeDatePeriods(node) {
        return this.dateRangeSet.map((dateRange, index) => this.getChildrenTotalPeriodMetaByIndex(node, index, dateRange.fromDate, dateRange.toDate));
    }
};
exports.CashFlowStatementDatePeriods = CashFlowStatementDatePeriods;
//# sourceMappingURL=CashFlowDatePeriods.js.map