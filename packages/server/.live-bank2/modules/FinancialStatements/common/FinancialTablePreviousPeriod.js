"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialTablePreviousPeriod = void 0;
const moment = require("moment");
const tableColumnKeys_1 = require("./constants/tableColumnKeys");
const FinancialTablePreviousPeriod = (Base) => class extends Base {
    constructor() {
        super(...arguments);
        this.getTotalPreviousPeriod = () => {
            return this.query.PPToDate;
        };
        this.getPreviousPeriodTotalColumn = (dateRange) => {
            const PPDate = dateRange
                ? dateRange.toDate
                : this.getTotalPreviousPeriod();
            const PPFormatted = moment(PPDate).format('YYYY-MM-DD');
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_PERIOD,
                label: this.i18n.t(`financial_sheet.previoud_period_date`, {
                    args: { date: PPFormatted },
                }),
            };
        };
        this.getPreviousPeriodChangeColumn = () => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_PERIOD_CHANGE,
                label: this.i18n.t('financial_sheet.previous_period_change'),
            };
        };
        this.getPreviousPeriodPercentageColumn = () => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_PERIOD_PERCENTAGE,
                label: this.i18n.t('financial_sheet.previous_period_percentage'),
            };
        };
        this.getPreviousPeriodTotalAccessor = () => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_PERIOD,
                accessor: 'previousPeriod.formattedAmount',
            };
        };
        this.getPreviousPeriodChangeAccessor = () => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_PERIOD_CHANGE,
                accessor: 'previousPeriodChange.formattedAmount',
            };
        };
        this.getPreviousPeriodPercentageAccessor = () => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_PERIOD_PERCENTAGE,
                accessor: 'previousPeriodPercentage.formattedAmount',
            };
        };
        this.getPreviousPeriodTotalHorizAccessor = (index) => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_PERIOD,
                accessor: `horizontalTotals[${index}].previousPeriod.formattedAmount`,
            };
        };
        this.getPreviousPeriodChangeHorizAccessor = (index) => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_PERIOD_CHANGE,
                accessor: `horizontalTotals[${index}].previousPeriodChange.formattedAmount`,
            };
        };
        this.getPreviousPeriodPercentageHorizAccessor = (index) => {
            return {
                key: tableColumnKeys_1.COMPARISON_COLUMN_KEYS.PREVIOUS_PERIOD_PERCENTAGE,
                accessor: `horizontalTotals[${index}].previousPeriodPercentage.formattedAmount`,
            };
        };
    }
};
exports.FinancialTablePreviousPeriod = FinancialTablePreviousPeriod;
//# sourceMappingURL=FinancialTablePreviousPeriod.js.map