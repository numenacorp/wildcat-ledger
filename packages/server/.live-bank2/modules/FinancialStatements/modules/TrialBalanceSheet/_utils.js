"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTrialBalanceSheetDefaultQuery = exports.sortTrialBalanceAccounts = void 0;
const moment = require("moment");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
const Sorting_utils_1 = require("../../utils/Sorting.utils");
const sortValueAccessors = {
    account: (account) => account.formattedName,
    debit: (account) => account.debit,
    credit: (account) => account.credit,
    total: (account) => account.balance,
};
const sortTrialBalanceAccounts = (accounts, columnSortBy, sortOrder = 'asc') => {
    const accessor = columnSortBy ? sortValueAccessors[columnSortBy] : undefined;
    return (0, Sorting_utils_1.sortFinancialReportNodes)(accounts, accessor, sortOrder);
};
exports.sortTrialBalanceAccounts = sortTrialBalanceAccounts;
const getTrialBalanceSheetDefaultQuery = () => ({
    fromDate: moment().startOf('year').format('YYYY-MM-DD'),
    toDate: moment().format('YYYY-MM-DD'),
    numberFormat: {
        divideOn1000: false,
        negativeFormat: 'mines',
        showZero: false,
        formatMoney: 'total',
        precision: 2,
    },
    basis: AccountingBasis_1.AccountingBasis.Accrual,
    noneZero: false,
    noneTransactions: true,
    onlyActive: false,
    accountIds: [],
});
exports.getTrialBalanceSheetDefaultQuery = getTrialBalanceSheetDefaultQuery;
//# sourceMappingURL=_utils.js.map