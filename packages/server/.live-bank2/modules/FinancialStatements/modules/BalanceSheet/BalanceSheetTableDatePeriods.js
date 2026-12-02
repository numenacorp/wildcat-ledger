"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetTableDatePeriods = void 0;
const function_1 = require("fp-ts/function");
const A = require("fp-ts/Array");
const fp_1 = require("../../../../common/fp");
const lodash_1 = require("lodash");
const moment = require("moment");
const FinancialDatePeriods_1 = require("../../common/FinancialDatePeriods");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
const BalanceSheetTableDatePeriods = (Base) => class extends (0, function_1.flow)(FinancialDatePeriods_1.FinancialDatePeriods)(Base) {
    constructor() {
        super(...arguments);
        this.formatColumnLabel = (dateRange) => {
            const monthFormat = (range) => moment(range.toDate).format('YYYY-MM');
            const yearFormat = (range) => moment(range.toDate).format('YYYY');
            const dayFormat = (range) => moment(range.toDate).format('YYYY-MM-DD');
            const conditions = [
                ['month', monthFormat],
                ['year', yearFormat],
                ['day', dayFormat],
                ['quarter', monthFormat],
                ['week', dayFormat],
            ];
            for (const [type, formatFn] of conditions) {
                if (this.query.isDisplayColumnsBy(type)) {
                    return formatFn(dateRange);
                }
            }
            return undefined;
        };
        this.datePeriodColumnsAccessor = (dateRange, index) => {
            return (0, function_1.flow)((accessors) => [
                ...this.previousPeriodHorizColumnAccessors(index),
                ...accessors,
            ], (accessors) => [
                ...this.previousYearHorizontalColumnAccessors(index),
                ...accessors,
            ], (accessors) => [
                ...this.percetangeDatePeriodColumnsAccessor(index),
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
        this.datePeriodChildrenColumns = (index, dateRange) => {
            return (0, function_1.flow)((columns) => [
                ...this.previousPeriodHorizontalColumns(dateRange),
                ...columns,
            ], (columns) => [
                ...this.getPreviousYearHorizontalColumns(dateRange),
                ...columns,
            ], (columns) => [...this.percentageColumns(), ...columns], (0, fp_1.unless)(lodash_1.isEmpty, (columns) => [
                {
                    key: tableColumnKeys_1.BALANCE_SHEET_COLUMN_KEYS.TOTAL,
                    label: this.i18n.t('balance_sheet.total'),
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
        return this.getDateRanges(this.query.fromDate, this.query.toDate, this.query.displayColumnsBy);
    }
};
exports.BalanceSheetTableDatePeriods = BalanceSheetTableDatePeriods;
//# sourceMappingURL=BalanceSheetTableDatePeriods.js.map