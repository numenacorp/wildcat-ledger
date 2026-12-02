"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialDateRanges = void 0;
const moment = require("moment");
const Report_types_1 = require("../types/Report.types");
const FinancialDateRanges = (Base) => class extends Base {
    constructor() {
        super(...arguments);
        this.getPreviousPeriodDate = (date, value = 1, unit = Report_types_1.IFinancialDatePeriodsUnit.Day) => {
            return moment(date).subtract(value, unit).toDate();
        };
        this.getPreviousPeriodDiff = (fromDate, toDate) => {
            return moment(toDate).diff(fromDate, 'days') + 1;
        };
        this.getPreviousPeriodDateRange = (fromDate, toDate, unit, amount = 1) => {
            const PPToDate = this.getPreviousPeriodDate(toDate, amount, unit);
            const PPFromDate = this.getPreviousPeriodDate(fromDate, amount, unit);
            return { toDate: PPToDate, fromDate: PPFromDate };
        };
        this.getPPTotalDateRange = (fromDate, toDate) => {
            const unit = this.getPreviousPeriodDiff(fromDate, toDate);
            return this.getPreviousPeriodDateRange(fromDate, toDate, Report_types_1.IFinancialDatePeriodsUnit.Day, unit);
        };
        this.getPPDatePeriodDateRange = (fromDate, toDate, unit) => {
            return this.getPreviousPeriodDateRange(fromDate, toDate, unit, 1);
        };
        this.getPreviousYearDate = (date) => {
            return moment(date).subtract(1, 'years').toDate();
        };
        this.getPreviousYearDateRange = (fromDate, toDate) => {
            const PYFromDate = this.getPreviousYearDate(fromDate);
            const PYToDate = this.getPreviousYearDate(toDate);
            return { fromDate: PYFromDate, toDate: PYToDate };
        };
    }
};
exports.FinancialDateRanges = FinancialDateRanges;
//# sourceMappingURL=FinancialDateRanges.js.map