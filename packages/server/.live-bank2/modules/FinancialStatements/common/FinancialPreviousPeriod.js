"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialPreviousPeriod = void 0;
const lodash_1 = require("lodash");
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../common/fp");
const FinancialDatePeriods_1 = require("./FinancialDatePeriods");
const FinancialPreviousPeriod = (Base) => class extends (0, function_1.flow)(FinancialDatePeriods_1.FinancialDatePeriods)(Base) {
    constructor() {
        super(...arguments);
        this.assocPreviousPeriodPercentageNode = (accountNode) => {
            const percentage = this.getPercentageBasis(accountNode.previousPeriod.amount, accountNode.previousPeriodChange.amount);
            return (0, fp_1.assoc)('previousPeriodPercentage', this.getPercentageAmountMeta(percentage), accountNode);
        };
        this.assocPreviousPeriodChangeNode = (accountNode) => {
            const change = this.getAmountChange(accountNode.total.amount, accountNode.previousPeriod.amount);
            return (0, fp_1.assoc)('previousPeriodChange', this.getAmountMeta(change), accountNode);
        };
        this.assocPreviousPeriodTotalPercentageNode = (accountNode) => {
            const percentage = this.getPercentageBasis(accountNode.previousPeriod.amount, accountNode.previousPeriodChange.amount);
            return (0, fp_1.assoc)('previousPeriodPercentage', this.getPercentageTotalAmountMeta(percentage), accountNode);
        };
        this.assocPreviousPeriodTotalChangeNode = (accountNode) => {
            const change = this.getAmountChange(accountNode.total.amount, accountNode.previousPeriod.amount);
            return (0, fp_1.assoc)('previousPeriodChange', this.getTotalAmountMeta(change), accountNode);
        };
        this.assocPreviousPeriodHorizNodeFromToDates = (periodUnit) => (horizNode) => {
            const { fromDate: PPFromDate, toDate: PPToDate } = this.getPreviousPeriodDateRange(horizNode.fromDate.date, horizNode.toDate.date, periodUnit);
            return (0, fp_1.assoc)('previousPeriodToDate', this.getDateMeta(PPToDate), (0, fp_1.assoc)('previousPeriodFromDate', this.getDateMeta(PPFromDate), horizNode));
        };
        this.getPPHorizNodesTotalSumation = (index, node) => {
            return (0, lodash_1.sumBy)(node.children, `horizontalTotals[${index}].previousPeriod.amount`);
        };
    }
};
exports.FinancialPreviousPeriod = FinancialPreviousPeriod;
//# sourceMappingURL=FinancialPreviousPeriod.js.map