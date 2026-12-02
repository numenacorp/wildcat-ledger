"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getVendorBalanceSummaryDefaultQuery = void 0;
const moment = require("moment");
const getVendorBalanceSummaryDefaultQuery = () => {
    return {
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
    };
};
exports.getVendorBalanceSummaryDefaultQuery = getVendorBalanceSummaryDefaultQuery;
//# sourceMappingURL=utils.js.map