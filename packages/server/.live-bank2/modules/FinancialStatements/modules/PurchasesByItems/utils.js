"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPurchasesByItemsDefaultQuery = void 0;
const moment = require("moment");
const getPurchasesByItemsDefaultQuery = () => ({
    fromDate: moment().startOf('month').format('YYYY-MM-DD'),
    toDate: moment().format('YYYY-MM-DD'),
    itemsIds: [],
    numberFormat: {
        precision: 2,
        divideOn1000: false,
        showZero: false,
        formatMoney: 'always',
        negativeFormat: 'mines',
    },
    noneTransactions: true,
    onlyActive: false,
});
exports.getPurchasesByItemsDefaultQuery = getPurchasesByItemsDefaultQuery;
//# sourceMappingURL=utils.js.map