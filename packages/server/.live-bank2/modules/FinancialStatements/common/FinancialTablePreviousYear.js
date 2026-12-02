"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialTablePreviousYear = void 0;
const moment = require("moment");
const tableColumnKeys_1 = require("./constants/tableColumnKeys");
const FinancialTablePreviousYear = (Base) => class extends Base {
    constructor() {
        super(...arguments);
        this.getTotalPreviousYear = () => {
            return this.query.PYToDate;
        };
        this.getPreviousYearTotalColumn = (dateRange) => {
            const PYDate = dateRange ? dateRange.toDate : this.getTotalPreviousYear();
            const PYFormatted = moment(PYDate).format('YYYY-MM-DD');
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_YEAR,
                label: this.i18n.t('financial_sheet.previous_year_date', {
                    args: { date: PYFormatted },
                }),
            };
        };
        this.getPreviousYearChangeColumn = () => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_YEAR_CHANGE,
                label: this.i18n.t('financial_sheet.previous_year_change'),
            };
        };
        this.getPreviousYearPercentageColumn = () => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_YEAR_PERCENTAGE,
                label: this.i18n.t('financial_sheet.previous_year_percentage'),
            };
        };
        this.getPreviousYearTotalAccessor = () => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_YEAR,
                accessor: 'previousYear.formattedAmount',
            };
        };
        this.getPreviousYearChangeAccessor = () => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_YEAR_CHANGE,
                accessor: 'previousYearChange.formattedAmount',
            };
        };
        this.getPreviousYearPercentageAccessor = () => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_YEAR_PERCENTAGE,
                accessor: 'previousYearPercentage.formattedAmount',
            };
        };
        this.getPreviousYearTotalHorizAccessor = (index) => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_YEAR,
                accessor: `horizontalTotals[${index}].previousYear.formattedAmount`,
            };
        };
        this.getPreviousYearChangeHorizAccessor = (index) => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_YEAR_CHANGE,
                accessor: `horizontalTotals[${index}].previousYearChange.formattedAmount`,
            };
        };
        this.getPreviousYearPercentageHorizAccessor = (index) => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_YEAR_PERCENTAGE,
                accessor: `horizontalTotals[${index}].previousYearPercentage.formattedAmount`,
            };
        };
    }
};
exports.FinancialTablePreviousYear = FinancialTablePreviousYear;
//# sourceMappingURL=FinancialTablePreviousYear.js.map