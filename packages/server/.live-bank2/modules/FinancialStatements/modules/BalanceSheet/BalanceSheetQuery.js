"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetQuery = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const FinancialDateRanges_1 = require("../../common/FinancialDateRanges");
const constants_1 = require("./constants");
class BalanceSheetQuery extends (0, function_1.flow)(FinancialDateRanges_1.FinancialDateRanges)(class {
}) {
    constructor(query) {
        super();
        this.isDisplayColumnsBy = (displayColumnsBy) => {
            return this.query.displayColumnsBy === displayColumnsBy;
        };
        this.isDisplayColumnsType = (displayColumnsType) => {
            return this.query.displayColumnsType === displayColumnsType;
        };
        this.isDatePeriodsColumnsType = () => {
            return this.isDisplayColumnsType(constants_1.DISPLAY_COLUMNS_BY.DATE_PERIODS);
        };
        this.isTotalColumnType = () => {
            return this.isDisplayColumnsType(constants_1.DISPLAY_COLUMNS_BY.TOTAL);
        };
        this.isColumnsPercentageActive = () => {
            return this.query.percentageOfColumn;
        };
        this.isRowsPercentageActive = () => {
            return this.query.percentageOfRow;
        };
        this.isPreviousYearActive = () => {
            return this.query.previousYear;
        };
        this.isPreviousYearPercentageActive = () => {
            return this.query.previousYearPercentageChange;
        };
        this.isPreviousYearChangeActive = () => {
            return this.query.previousYearAmountChange;
        };
        this.isPreviousPeriodActive = () => {
            return this.query.previousPeriod;
        };
        this.isPreviousPeriodPercentageActive = () => {
            return this.query.previousPeriodPercentageChange;
        };
        this.isPreviousPeriodChangeActive = () => {
            return this.query.previousPeriodAmountChange;
        };
        if (query.previousPeriodPercentageChange) {
            query.previousPeriodAmountChange = true;
        }
        if (query.previousPeriodAmountChange) {
            query.previousPeriod = true;
        }
        if (query.previousYearPercentageChange) {
            query.previousYearAmountChange = true;
        }
        if (query.previousYearAmountChange) {
            query.previousYear = true;
        }
        this.query = query;
        this.PYToDate = this.getPreviousYearDate(this.query.toDate);
        this.PYFromDate = this.getPreviousYearDate(this.query.fromDate);
        if (this.isTotalColumnType()) {
            const { fromDate, toDate } = this.getPPTotalDateRange(this.query.fromDate, this.query.toDate);
            this.PPToDate = toDate;
            this.PPFromDate = fromDate;
        }
        else if (this.isDatePeriodsColumnsType()) {
            const { fromDate, toDate } = this.getPPDatePeriodDateRange(this.query.fromDate, this.query.toDate, this.query.displayColumnsBy);
            this.PPToDate = toDate;
            this.PPFromDate = fromDate;
        }
        return (0, lodash_1.merge)(this, query);
    }
}
exports.BalanceSheetQuery = BalanceSheetQuery;
//# sourceMappingURL=BalanceSheetQuery.js.map