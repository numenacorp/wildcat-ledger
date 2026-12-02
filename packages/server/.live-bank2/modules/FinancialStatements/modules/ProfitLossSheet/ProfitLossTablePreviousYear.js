"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfitLossTablePreviousYear = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const FinancialTablePreviousYear_1 = require("../../common/FinancialTablePreviousYear");
const FinancialDateRanges_1 = require("../../common/FinancialDateRanges");
const ProfitLossTablePreviousYear = (Base) => class extends (0, function_1.flow)(FinancialTablePreviousYear_1.FinancialTablePreviousYear, FinancialDateRanges_1.FinancialDateRanges)(Base) {
    constructor() {
        super(...arguments);
        this.getPreviousYearColumns = (dateRange) => {
            return (0, function_1.flow)((columns) => [
                ...columns,
                this.getPreviousYearTotalColumn(dateRange),
            ], (0, fp_1.when)(this.query.isPreviousYearChangeActive, (columns) => [
                ...columns,
                this.getPreviousYearChangeColumn(),
            ]), (0, fp_1.when)(this.query.isPreviousYearPercentageActive, (columns) => [
                ...columns,
                this.getPreviousYearPercentageColumn(),
            ]))([]);
        };
        this.previousYearDatePeriodColumnCompose = (dateRange) => {
            const PYDateRange = this.getPreviousYearDateRange(dateRange.fromDate, dateRange.toDate);
            return this.getPreviousYearColumns(PYDateRange);
        };
        this.getPreviousYearDatePeriodColumnPlugin = (dateRange) => {
            return this.previousYearDatePeriodColumnCompose(dateRange);
        };
        this.previousYearColumnAccessor = () => {
            return (0, function_1.flow)((accessors) => [
                ...accessors,
                this.getPreviousYearTotalAccessor(),
            ], (0, fp_1.when)(this.query.isPreviousYearChangeActive, (accessors) => [
                ...accessors,
                this.getPreviousYearChangeAccessor(),
            ]), (0, fp_1.when)(this.query.isPreviousYearPercentageActive, (accessors) => [
                ...accessors,
                this.getPreviousYearPercentageAccessor(),
            ]))([]);
        };
        this.previousYearHorizontalColumnAccessors = (index) => {
            return (0, function_1.flow)((accessors) => [
                ...accessors,
                this.getPreviousYearTotalHorizAccessor(index),
            ], (0, fp_1.when)(this.query.isPreviousYearChangeActive, (accessors) => [
                ...accessors,
                this.getPreviousYearChangeHorizAccessor(index),
            ]), (0, fp_1.when)(this.query.isPreviousYearPercentageActive, (accessors) => [
                ...accessors,
                this.getPreviousYearPercentageHorizAccessor(index),
            ]))([]);
        };
    }
};
exports.ProfitLossTablePreviousYear = ProfitLossTablePreviousYear;
//# sourceMappingURL=ProfitLossTablePreviousYear.js.map