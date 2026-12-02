"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialDatePeriods = void 0;
const function_1 = require("fp-ts/function");
const lodash_1 = require("lodash");
const Report_types_1 = require("../types/Report.types");
const date_range_collection_1 = require("../../../utils/date-range-collection");
const FinancialDateRanges_1 = require("./FinancialDateRanges");
const FinancialDatePeriods = (Base) => class extends (0, function_1.flow)(FinancialDateRanges_1.FinancialDateRanges)(Base) {
    constructor() {
        super(...arguments);
        this.getDateRanges = (0, lodash_1.memoize)((fromDate, toDate, unit) => {
            return (0, date_range_collection_1.dateRangeFromToCollection)(fromDate, toDate, unit);
        });
        this.getDatePeriodMeta = (total, fromDate, toDate, overrideSettings) => {
            return {
                fromDate: this.getDateMeta(fromDate),
                toDate: this.getDateMeta(toDate),
                total: this.getAmountMeta(total, overrideSettings),
            };
        };
        this.getDatePeriodTotalMeta = (total, fromDate, toDate, overrideSettings = {}) => {
            return this.getDatePeriodMeta(total, fromDate, toDate, {
                money: true,
                ...overrideSettings,
            });
        };
        this.getNodeDatePeriods = (fromDate, toDate, periodsUnit, node, callback) => {
            const boundCallback = (boundFromDate, boundToDate, index) => callback(node, boundFromDate, boundToDate, index);
            const dateRanges = this.getDateRanges(fromDate, toDate, periodsUnit);
            return dateRanges.map((dateRange, index) => {
                return boundCallback(dateRange.fromDate, dateRange.toDate, index);
            });
        };
        this.getGroupByFromDisplayColumnsBy = (columnsBy) => {
            const paris = {
                week: Report_types_1.IAccountTransactionsGroupBy.Day,
                quarter: Report_types_1.IAccountTransactionsGroupBy.Month,
                year: Report_types_1.IAccountTransactionsGroupBy.Year,
                month: Report_types_1.IAccountTransactionsGroupBy.Month,
                day: Report_types_1.IAccountTransactionsGroupBy.Day,
            };
            return paris[columnsBy];
        };
    }
};
exports.FinancialDatePeriods = FinancialDatePeriods;
//# sourceMappingURL=FinancialDatePeriods.js.map