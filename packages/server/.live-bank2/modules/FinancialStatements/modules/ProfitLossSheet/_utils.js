"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sortProfitLossSheetAccountsNodes = void 0;
const ProfitLossSheet_types_1 = require("./ProfitLossSheet.types");
const Sorting_utils_1 = require("../../utils/Sorting.utils");
const sortValueAccessors = {
    name: (node) => node.name,
    total: (node) => node.total?.amount ?? 0,
    previous_period: (node) => node.previousPeriod?.amount ?? 0,
    previous_period_change: (node) => node.previousPeriodChange?.amount ?? 0,
    previous_period_percentage: (node) => node.previousPeriodPercentage?.amount ?? 0,
    previous_year: (node) => node.previousYear?.amount ?? 0,
    previous_year_change: (node) => node.previousYearChange?.amount ?? 0,
    previous_year_percentage: (node) => node.previousYearPercentage?.amount ?? 0,
    percentage_income: (node) => node.percentageIncome?.amount ?? 0,
    percentage_expenses: (node) => node.percentageExpense?.amount ?? 0,
    percentage_column: (node) => node.percentageColumn?.amount ?? 0,
    percentage_row: (node) => node.percentageRow?.amount ?? 0,
};
const isAccountNode = (node) => {
    return node.nodeType === ProfitLossSheet_types_1.ProfitLossNodeType.ACCOUNT;
};
const sortProfitLossSheetAccountsNodes = (nodes, columnSortBy, sortOrder = 'asc') => {
    const accessor = columnSortBy ? sortValueAccessors[columnSortBy] : undefined;
    return (0, Sorting_utils_1.sortFinancialReportNodesTree)(nodes, isAccountNode, accessor, sortOrder);
};
exports.sortProfitLossSheetAccountsNodes = sortProfitLossSheetAccountsNodes;
//# sourceMappingURL=_utils.js.map