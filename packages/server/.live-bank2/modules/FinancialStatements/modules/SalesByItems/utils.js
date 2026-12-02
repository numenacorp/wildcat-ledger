"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSalesByItemsDefaultQuery = void 0;
const moment = require("moment");
const getSalesByItemsDefaultQuery = () => {
    return {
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
    };
};
exports.getSalesByItemsDefaultQuery = getSalesByItemsDefaultQuery;
//# sourceMappingURL=utils.js.map