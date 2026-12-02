"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mergeQueryWithDefaults = exports.getDefaultPLQuery = void 0;
const moment = require("moment");
const lodash_1 = require("lodash");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
const getDefaultPLQuery = () => ({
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
    noneTransactions: false,
    displayColumnsType: 'total',
    displayColumnsBy: 'month',
    accountsIds: [],
    percentageColumn: false,
    percentageRow: false,
    percentageIncome: false,
    percentageExpense: false,
    previousPeriod: false,
    previousPeriodAmountChange: false,
    previousPeriodPercentageChange: false,
    previousYear: false,
    previousYearAmountChange: false,
    previousYearPercentageChange: false,
});
exports.getDefaultPLQuery = getDefaultPLQuery;
const mergeQueryWithDefaults = (query) => {
    return (0, lodash_1.merge)((0, exports.getDefaultPLQuery)(), query);
};
exports.mergeQueryWithDefaults = mergeQueryWithDefaults;
//# sourceMappingURL=utils.js.map