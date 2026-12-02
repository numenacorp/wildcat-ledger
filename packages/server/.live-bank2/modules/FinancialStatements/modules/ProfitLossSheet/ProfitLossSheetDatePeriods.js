"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfitLossSheetDatePeriods = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const FinancialDatePeriods_1 = require("../../common/FinancialDatePeriods");
const ProfitLossSheetDatePeriods = (Base) => class extends (0, function_1.flow)(FinancialDatePeriods_1.FinancialDatePeriods)(Base) {
    constructor() {
        super(...arguments);
        this.getReportNodeDatePeriods = (node, callback) => {
            return this.getNodeDatePeriods(this.query.fromDate, this.query.toDate, this.query.displayColumnsBy, node, callback);
        };
        this.getAccountNodeDatePeriodTotal = (node, fromDate, toDate) => {
            const accountIds = this.repository.getAccountsIdsIncludingChildren(node.id);
            const periodTotal = this.repository.periodsAccountsLedger
                .whereAccountsIds(accountIds)
                .whereFromDate(fromDate)
                .whereToDate(toDate)
                .getClosingBalance();
            return this.getDatePeriodTotalMeta(periodTotal, fromDate, toDate);
        };
        this.getAccountNodeDatePeriod = (node) => {
            return this.getReportNodeDatePeriods(node, this.getAccountNodeDatePeriodTotal);
        };
        this.assocAccountNodeDatePeriod = (node) => {
            const datePeriods = this.getAccountNodeDatePeriod(node);
            return (0, fp_1.assoc)('horizontalTotals', datePeriods, node);
        };
        this.getAggregateDatePeriodIndexTotal = (node, index) => {
            return (0, lodash_1.sumBy)(node.children, `horizontalTotals[${index}].total.amount`);
        };
        this.getAggregateNodeDatePeriodTotal = (node, fromDate, toDate, index) => {
            const periodTotal = this.getAggregateDatePeriodIndexTotal(node, index);
            return this.getDatePeriodTotalMeta(periodTotal, fromDate, toDate);
        };
        this.getAggregateNodeDatePeriod = (node) => {
            return this.getReportNodeDatePeriods(node, this.getAggregateNodeDatePeriodTotal);
        };
        this.assocAggregateDatePeriod = (node) => {
            const datePeriods = this.getAggregateNodeDatePeriod(node);
            return (0, fp_1.assoc)('horizontalTotals', datePeriods, node);
        };
        this.getEquationNodeDatePeriod = (accNodes, equation) => (node, fromDate, toDate, index) => {
            const tableNodes = this.getNodesTableForEvaluating(`horizontalTotals[${index}].total.amount`, accNodes);
            const total = this.evaluateEquation(equation, tableNodes);
            return this.getDatePeriodTotalMeta(total, fromDate, toDate);
        };
        this.getEquationNodeDatePeriods = (accNodes, equation, node) => {
            return this.getReportNodeDatePeriods(node, this.getEquationNodeDatePeriod(accNodes, equation));
        };
        this.assocEquationNodeDatePeriod = (accNodes, equation) => (node) => {
            const periods = this.getEquationNodeDatePeriods(accNodes, equation, node);
            return (0, fp_1.assoc)('horizontalTotals', periods, node);
        };
    }
    get datePeriods() {
        return this.getDateRanges(this.query.fromDate, this.query.toDate, this.query.displayColumnsBy);
    }
};
exports.ProfitLossSheetDatePeriods = ProfitLossSheetDatePeriods;
//# sourceMappingURL=ProfitLossSheetDatePeriods.js.map