"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBankAccountTransactionsDefaultQuery = exports.formatBankTransactionsStatus = exports.groupMatchedBankTransactions = exports.groupUncategorizedTransactions = void 0;
const R = require("ramda");
const groupUncategorizedTransactions = (uncategorizedTransactions) => {
    return new Map(R.toPairs(R.groupBy((transaction) => `${transaction.categorizeRefType}-${transaction.categorizeRefId}`, uncategorizedTransactions)));
};
exports.groupUncategorizedTransactions = groupUncategorizedTransactions;
const groupMatchedBankTransactions = (uncategorizedTransactions) => {
    return new Map(R.toPairs(R.groupBy((transaction) => `${transaction.referenceType}-${transaction.referenceId}`, uncategorizedTransactions)));
};
exports.groupMatchedBankTransactions = groupMatchedBankTransactions;
const formatBankTransactionsStatus = (status) => {
    switch (status) {
        case 'categorized':
            return 'Categorized';
        case 'matched':
            return 'Matched';
        case 'manual':
            return 'Manual';
    }
};
exports.formatBankTransactionsStatus = formatBankTransactionsStatus;
const getBankAccountTransactionsDefaultQuery = () => {
    return {
        pageSize: 50,
        page: 1,
        numberFormat: {
            precision: 2,
            divideOn1000: false,
            showZero: false,
            formatMoney: 'total',
            negativeFormat: 'mines',
        },
    };
};
exports.getBankAccountTransactionsDefaultQuery = getBankAccountTransactionsDefaultQuery;
//# sourceMappingURL=_utils.js.map