"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sortBalanceSheetAccountsNodes = void 0;
const BalanceSheet_types_1 = require("./BalanceSheet.types");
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
    percentage_of_column: (node) => node.percentageColumn?.amount ?? 0,
    percentage_of_row: (node) => node.percentageRow?.amount ?? 0,
};
const isAccountNode = (node) => {
    return node.nodeType === BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNT;
};
const sortBalanceSheetAccountsNodes = (nodes, columnSortBy, sortOrder = 'asc') => {
    const accessor = columnSortBy ? sortValueAccessors[columnSortBy] : undefined;
    return (0, Sorting_utils_1.sortFinancialReportNodesTree)(nodes, isAccountNode, accessor, sortOrder);
};
exports.sortBalanceSheetAccountsNodes = sortBalanceSheetAccountsNodes;
//# sourceMappingURL=_utils.js.map