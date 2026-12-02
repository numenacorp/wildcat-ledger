"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTransactionsByCustomerDefaultQuery = void 0;
const moment = require("moment");
const getTransactionsByCustomerDefaultQuery = () => {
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
        customersIds: [],
    };
};
exports.getTransactionsByCustomerDefaultQuery = getTransactionsByCustomerDefaultQuery;
//# sourceMappingURL=utils.js.map