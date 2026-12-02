"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfitLossTablePreviousPeriod = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const FinancialTablePreviousPeriod_1 = require("../../common/FinancialTablePreviousPeriod");
const ProfitLossTablePreviousPeriod = (Base) => class extends (0, function_1.flow)(FinancialTablePreviousPeriod_1.FinancialTablePreviousPeriod)(Base) {
    constructor() {
        super(...arguments);
        this.getPreviousPeriodColumns = (dateRange) => {
            return (0, function_1.flow)((columns) => [
                ...columns,
                this.getPreviousPeriodTotalColumn(dateRange),
            ], (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, (columns) => [
                ...columns,
                this.getPreviousPeriodChangeColumn(),
            ]), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, (columns) => [
                ...columns,
                this.getPreviousPeriodPercentageColumn(),
            ]))([]);
        };
        this.getPreviousPeriodDatePeriodsPlugin = (dateRange) => {
            const PPDateRange = this.getPPDatePeriodDateRange(dateRange.fromDate, dateRange.toDate, this.query.displayColumnsBy);
            return this.getPreviousPeriodColumns(PPDateRange);
        };
        this.previousPeriodColumnAccessor = () => {
            return (0, function_1.flow)((accessors) => [
                ...accessors,
                this.getPreviousPeriodTotalAccessor(),
            ], (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, (accessors) => [
                ...accessors,
                this.getPreviousPeriodChangeAccessor(),
            ]), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, (accessors) => [
                ...accessors,
                this.getPreviousPeriodPercentageAccessor(),
            ]))([]);
        };
        this.previousPeriodHorizontalColumnAccessors = (index) => {
            return (0, function_1.flow)((accessors) => [
                ...accessors,
                this.getPreviousPeriodTotalHorizAccessor(index),
            ], (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, (accessors) => [
                ...accessors,
                this.getPreviousPeriodChangeHorizAccessor(index),
            ]), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, (accessors) => [
                ...accessors,
                this.getPreviousPeriodPercentageHorizAccessor(index),
            ]))([]);
        };
    }
};
exports.ProfitLossTablePreviousPeriod = ProfitLossTablePreviousPeriod;
//# sourceMappingURL=ProfitLossTablePreviousPeriod.js.map