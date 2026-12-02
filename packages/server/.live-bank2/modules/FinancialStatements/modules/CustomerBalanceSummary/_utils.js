"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCustomerBalanceSummaryDefaultQuery = void 0;
const moment = require("moment");
const getCustomerBalanceSummaryDefaultQuery = () => ({
    asDate: moment().format('YYYY-MM-DD'),
    numberFormat: {
        precision: 2,
        divideOn1000: false,
        showZero: false,
        formatMoney: 'total',
        negativeFormat: 'mines',
    },
    percentageColumn: false,
    noneZero: false,
    noneTransactions: true,
});
exports.getCustomerBalanceSummaryDefaultQuery = getCustomerBalanceSummaryDefaultQuery;
//# sourceMappingURL=_utils.js.map