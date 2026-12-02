"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTransactionsByVendorDefaultQuery = void 0;
const moment = require("moment");
const getTransactionsByVendorDefaultQuery = () => {
    return {
        fromDate: moment().startOf('month').format('YYYY-MM-DD'),
        toDate: moment().format('YYYY-MM-DD'),
        numberFormat: {
            precision: 2,
            divideOn1000: false,
            showZero: false,
            formatMoney: 'total',
            negativeFormat: 'mines',
        },
        comparison: {
            percentageOfColumn: true,
        },
        noneZero: false,
        noneTransactions: true,
        vendorsIds: [],
    };
};
exports.getTransactionsByVendorDefaultQuery = getTransactionsByVendorDefaultQuery;
//# sourceMappingURL=utils.js.map