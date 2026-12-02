"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialPreviousYear = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const fp_1 = require("../../../common/fp");
const FinancialDatePeriods_1 = require("./FinancialDatePeriods");
const FinancialPreviousYear = (Base) => class extends (0, function_1.flow)(FinancialDatePeriods_1.FinancialDatePeriods)(Base) {
    constructor() {
        super(...arguments);
        this.assocPreviousYearChangetNode = (node) => {
            const change = this.getAmountChange(node.total.amount, node.previousYear.amount);
            return (0, fp_1.assoc)('previousYearChange', this.getAmountMeta(change), node);
        };
        this.assocPreviousYearPercentageNode = (node) => {
            const percentage = this.getPercentageBasis(node.previousYear.amount, node.previousYearChange.amount);
            return (0, fp_1.assoc)('previousYearPercentage', this.getPercentageAmountMeta(percentage), node);
        };
        this.assocPreviousYearTotalChangeNode = (node) => {
            const change = this.getAmountChange(node.total.amount, node.previousYear.amount);
            return (0, fp_1.assoc)('previousYearChange', this.getTotalAmountMeta(change), node);
        };
        this.assocPreviousYearTotalPercentageNode = (node) => {
            const percentage = this.getPercentageBasis(node.previousYear.amount, node.previousYearChange.amount);
            return (0, fp_1.assoc)('previousYearPercentage', this.getPercentageTotalAmountMeta(percentage), node);
        };
        this.assocPreviousYearHorizNodeFromToDates = (horizNode) => {
            const PYFromDate = this.getPreviousYearDate(horizNode.fromDate.date);
            const PYToDate = this.getPreviousYearDate(horizNode.toDate.date);
            return (0, fp_1.assoc)('previousYearToDate', this.getDateMeta(PYToDate), (0, fp_1.assoc)('previousYearFromDate', this.getDateMeta(PYFromDate), horizNode));
        };
        this.getPYHorizNodesTotalSumation = (index, node) => {
            return (0, lodash_1.sumBy)(node.children, `horizontalTotals[${index}].previousYear.amount`);
        };
    }
};
exports.FinancialPreviousYear = FinancialPreviousYear;
//# sourceMappingURL=FinancialPreviousYear.js.map