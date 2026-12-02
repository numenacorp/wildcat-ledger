"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetTablePercentage = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
const BalanceSheetTablePercentage = (Base) => class BalanceSheetComparsionPreviousYear extends Base {
    constructor() {
        super(...arguments);
        this.percentageColumns = () => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isColumnsPercentageActive, (columns) => [
                ...columns,
                {
                    key: tableColumnKeys_1.BALANCE_SHEET_COLUMN_KEYS.PERCENTAGE_OF_COLUMN,
                    label: this.i18n.t('balance_sheet.percentage_of_column'),
                },
            ]), (0, fp_1.when)(this.query.isRowsPercentageActive, (columns) => [
                ...columns,
                {
                    key: tableColumnKeys_1.BALANCE_SHEET_COLUMN_KEYS.PERCENTAGE_OF_ROW,
                    label: this.i18n.t('balance_sheet.percentage_of_row'),
                },
            ]))([]);
        };
        this.percentageColumnsAccessor = () => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isColumnsPercentageActive, (accessors) => [
                ...accessors,
                {
                    key: tableColumnKeys_1.BALANCE_SHEET_COLUMN_KEYS.PERCENTAGE_OF_COLUMN,
                    accessor: 'percentageColumn.formattedAmount',
                },
            ]), (0, fp_1.when)(this.query.isRowsPercentageActive, (accessors) => [
                ...accessors,
                {
                    key: tableColumnKeys_1.BALANCE_SHEET_COLUMN_KEYS.PERCENTAGE_OF_ROW,
                    accessor: 'percentageRow.formattedAmount',
                },
            ]))([]);
        };
        this.percetangeDatePeriodColumnsAccessor = (index) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isColumnsPercentageActive, (accessors) => [
                ...accessors,
                {
                    key: `percentage_of_column-${index}`,
                    accessor: `horizontalTotals[${index}].percentageColumn.formattedAmount`,
                },
            ]), (0, fp_1.when)(this.query.isRowsPercentageActive, (accessors) => [
                ...accessors,
                {
                    key: `percentage_of_row-${index}`,
                    accessor: `horizontalTotals[${index}].percentageRow.formattedAmount`,
                },
            ]))([]);
        };
    }
};
exports.BalanceSheetTablePercentage = BalanceSheetTablePercentage;
//# sourceMappingURL=BalanceSheetTablePercentage.js.map