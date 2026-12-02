"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTransactionsByReferenceQuery = void 0;
const getTransactionsByReferenceQuery = () => ({
    numberFormat: {
        precision: 2,
        divideOn1000: false,
        showZero: false,
        formatMoney: 'total',
        negativeFormat: 'mines',
    },
});
exports.getTransactionsByReferenceQuery = getTransactionsByReferenceQuery;
//# sourceMappingURL=_utils.js.map