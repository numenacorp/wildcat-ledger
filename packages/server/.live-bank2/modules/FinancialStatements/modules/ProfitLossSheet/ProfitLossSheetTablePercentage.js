"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfitLossSheetTablePercentage = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
const ProfitLossSheetTablePercentage = (Base) => class extends Base {
    constructor() {
        super(...arguments);
        this.percentageColumns = () => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isIncomePercentage, (columns) => [
                ...columns,
                {
                    key: tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS.PERCENTAGE_OF_INCOME,
                    label: this.i18n.t('profit_loss_sheet.percentage_of_income'),
                },
            ]), (0, fp_1.when)(this.query.isExpensesPercentage, (columns) => [
                ...columns,
                {
                    key: tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS.PERCENTAGE_OF_EXPENSES,
                    label: this.i18n.t('profit_loss_sheet.percentage_of_expenses'),
                },
            ]), (0, fp_1.when)(this.query.isColumnPercentage, (columns) => [
                ...columns,
                {
                    key: tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS.PERCENTAGE_OF_COLUMN,
                    label: this.i18n.t('profit_loss_sheet.percentage_of_column'),
                },
            ]), (0, fp_1.when)(this.query.isRowPercentage, (columns) => [
                ...columns,
                {
                    key: tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS.PERCENTAGE_OF_ROW,
                    label: this.i18n.t('profit_loss_sheet.percentage_of_row'),
                },
            ]))([]);
        };
        this.percentageColumnsAccessor = () => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isIncomePercentage, (accessors) => [
                ...accessors,
                {
                    key: tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS.PERCENTAGE_OF_INCOME,
                    accessor: 'percentageIncome.formattedAmount',
                },
            ]), (0, fp_1.when)(this.query.isExpensesPercentage, (accessors) => [
                ...accessors,
                {
                    key: 'percentage_expense',
                    accessor: 'percentageExpense.formattedAmount',
                },
            ]), (0, fp_1.when)(this.query.isColumnPercentage, (accessors) => [
                ...accessors,
                {
                    key: tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS.PERCENTAGE_OF_COLUMN,
                    accessor: 'percentageColumn.formattedAmount',
                },
            ]), (0, fp_1.when)(this.query.isRowPercentage, (accessors) => [
                ...accessors,
                {
                    key: tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS.PERCENTAGE_OF_ROW,
                    accessor: 'percentageRow.formattedAmount',
                },
            ]))([]);
        };
        this.percetangeHorizontalColumnsAccessor = (index) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isIncomePercentage, (accessors) => [
                ...accessors,
                {
                    key: `percentage_income-${index}`,
                    accessor: `horizontalTotals[${index}].percentageIncome.formattedAmount`,
                },
            ]), (0, fp_1.when)(this.query.isExpensesPercentage, (accessors) => [
                ...accessors,
                {
                    key: `percentage_expense-${index}`,
                    accessor: `horizontalTotals[${index}].percentageExpense.formattedAmount`,
                },
            ]), (0, fp_1.when)(this.query.isColumnPercentage, (accessors) => [
                ...accessors,
                {
                    key: `percentage_of_column-${index}`,
                    accessor: `horizontalTotals[${index}].percentageColumn.formattedAmount`,
                },
            ]), (0, fp_1.when)(this.query.isRowPercentage, (accessors) => [
                ...accessors,
                {
                    key: `percentage_of_row-${index}`,
                    accessor: `horizontalTotals[${index}].percentageRow.formattedAmount`,
                },
            ]))([]);
        };
    }
};
exports.ProfitLossSheetTablePercentage = ProfitLossSheetTablePercentage;
//# sourceMappingURL=ProfitLossSheetTablePercentage.js.map