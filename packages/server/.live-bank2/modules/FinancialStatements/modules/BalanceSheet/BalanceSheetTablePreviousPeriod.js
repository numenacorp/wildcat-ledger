"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetTablePreviousPeriod = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const FinancialTablePreviousPeriod_1 = require("../../common/FinancialTablePreviousPeriod");
const FinancialDateRanges_1 = require("../../common/FinancialDateRanges");
const BalanceSheetTablePreviousPeriod = (Base) => class BalanceSheetTablePreviousPeriod extends (0, function_1.flow)(FinancialTablePreviousPeriod_1.FinancialTablePreviousPeriod, FinancialDateRanges_1.FinancialDateRanges)(Base) {
    constructor() {
        super(...arguments);
        this.previousPeriodColumns = (dateRange) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousPeriodActive, (columns) => [
                ...columns,
                this.getPreviousPeriodTotalColumn(dateRange),
            ]), (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, (columns) => [
                ...columns,
                this.getPreviousPeriodChangeColumn(),
            ]), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, (columns) => [
                ...columns,
                this.getPreviousPeriodPercentageColumn(),
            ]))([]);
        };
        this.previousPeriodHorizontalColumns = (dateRange) => {
            const PPDateRange = this.getPPDatePeriodDateRange(dateRange.fromDate, dateRange.toDate, this.query.displayColumnsBy);
            return this.previousPeriodColumns({
                fromDate: PPDateRange.fromDate,
                toDate: PPDateRange.toDate,
            });
        };
        this.previousPeriodColumnAccessor = () => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousPeriodActive, (accessors) => [
                ...accessors,
                this.getPreviousPeriodTotalAccessor(),
            ]), (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, (accessors) => [
                ...accessors,
                this.getPreviousPeriodChangeAccessor(),
            ]), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, (accessors) => [
                ...accessors,
                this.getPreviousPeriodPercentageAccessor(),
            ]))([]);
        };
        this.previousPeriodHorizColumnAccessors = (index) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousPeriodActive, (accessors) => [
                ...accessors,
                this.getPreviousPeriodTotalHorizAccessor(index),
            ]), (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, (accessors) => [
                ...accessors,
                this.getPreviousPeriodChangeHorizAccessor(index),
            ]), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, (accessors) => [
                ...accessors,
                this.getPreviousPeriodPercentageHorizAccessor(index),
            ]))([]);
        };
    }
};
exports.BalanceSheetTablePreviousPeriod = BalanceSheetTablePreviousPeriod;
//# sourceMappingURL=BalanceSheetTablePreviousPeriod.js.map