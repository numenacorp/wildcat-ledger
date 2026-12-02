"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfitLossSheetTableDatePeriods = void 0;
const function_1 = require("fp-ts/function");
const A = require("fp-ts/Array");
const moment = require("moment");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const ProfitLossSheetTablePercentage_1 = require("./ProfitLossSheetTablePercentage");
const ProfitLossTablePreviousPeriod_1 = require("./ProfitLossTablePreviousPeriod");
const FinancialDatePeriods_1 = require("../../common/FinancialDatePeriods");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
const ProfitLossSheetTableDatePeriods = (Base) => class extends (0, function_1.flow)(ProfitLossSheetTablePercentage_1.ProfitLossSheetTablePercentage, ProfitLossTablePreviousPeriod_1.ProfitLossTablePreviousPeriod, FinancialDatePeriods_1.FinancialDatePeriods)(Base) {
    constructor() {
        super(...arguments);
        this.datePeriodColumnsAccessor = (dateRange, index) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousPeriodActive, (accessors) => [
                ...this.previousPeriodHorizontalColumnAccessors(index),
                ...accessors,
            ]), (0, fp_1.when)(this.query.isPreviousYearActive, (accessors) => [
                ...this.previousYearHorizontalColumnAccessors(index),
                ...accessors,
            ]), (accessors) => [
                ...this.percetangeHorizontalColumnsAccessor(index),
                ...accessors,
            ], (accessors) => [
                {
                    key: `date-range-${index}`,
                    accessor: `horizontalTotals[${index}].total.formattedAmount`,
                },
                ...accessors,
            ])([]);
        };
        this.datePeriodsColumnsAccessors = () => {
            return A.flatten(A.mapWithIndex((index, dateRange) => this.datePeriodColumnsAccessor(dateRange, index))(this.datePeriods));
        };
        this.formatColumnLabel = (dateRange) => {
            const monthFormat = (range) => moment(range.toDate).format('YYYY-MM');
            const yearFormat = (range) => moment(range.toDate).format('YYYY');
            const dayFormat = (range) => moment(range.toDate).format('YYYY-MM-DD');
            if (this.query.isDisplayColumnsBy('month')) {
                return monthFormat(dateRange);
            }
            if (this.query.isDisplayColumnsBy('year')) {
                return yearFormat(dateRange);
            }
            if (this.query.isDisplayColumnsBy('day')) {
                return dayFormat(dateRange);
            }
            if (this.query.isDisplayColumnsBy('quarter')) {
                return monthFormat(dateRange);
            }
            if (this.query.isDisplayColumnsBy('week')) {
                return dayFormat(dateRange);
            }
            return undefined;
        };
        this.datePeriodChildrenColumns = (index, dateRange) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousPeriodActive, (columns) => [
                ...this.getPreviousPeriodDatePeriodsPlugin(dateRange),
                ...columns,
            ]), (0, fp_1.when)(this.query.isPreviousYearActive, (columns) => [
                ...this.getPreviousYearDatePeriodColumnPlugin(dateRange),
                ...columns,
            ]), (columns) => [...this.percentageColumns(), ...columns], (0, fp_1.unless)(lodash_1.isEmpty, (columns) => [
                {
                    key: tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS.TOTAL,
                    label: this.i18n.t('profit_loss_sheet.total'),
                },
                ...columns,
            ]))([]);
        };
        this.datePeriodColumn = (dateRange, index) => {
            return {
                key: `date-range-${index}`,
                label: this.formatColumnLabel(dateRange),
                children: this.datePeriodChildrenColumns(index, dateRange),
            };
        };
        this.datePeriodsColumns = () => {
            return this.datePeriods.map(this.datePeriodColumn);
        };
    }
    get datePeriods() {
        return this.getDateRanges(this.query.query.fromDate, this.query.query.toDate, this.query.query.displayColumnsBy);
    }
};
exports.ProfitLossSheetTableDatePeriods = ProfitLossSheetTableDatePeriods;
//# sourceMappingURL=ProfitLossSheetTableDatePeriods.js.map