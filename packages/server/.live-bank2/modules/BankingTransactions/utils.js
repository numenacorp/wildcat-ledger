"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCashflowTransactionFormattedType = exports.getTransactionTypeLabel = exports.validateTransactionShouldBeCategorized = exports.validateUncategorizedTransactionsNotExcluded = exports.transformCategorizeTransToCashflow = exports.getCashflowAccountTransactionsTypes = exports.transformCashflowTransactionType = void 0;
exports.getCashflowTransactionType = getCashflowTransactionType;
const lodash_1 = require("lodash");
const constants_1 = require("./constants");
const ServiceError_1 = require("../Items/ServiceError");
const transformCashflowTransactionType = (type) => {
    return (0, lodash_1.upperFirst)((0, lodash_1.camelCase)(type));
};
exports.transformCashflowTransactionType = transformCashflowTransactionType;
function getCashflowTransactionType(transactionType) {
    const _transactionType = (0, exports.transformCashflowTransactionType)(transactionType);
    return constants_1.CASHFLOW_TRANSACTION_TYPE_META[_transactionType];
}
const getCashflowAccountTransactionsTypes = () => {
    return Object.values(constants_1.CASHFLOW_TRANSACTION_TYPE_META).map((meta) => meta.type);
};
exports.getCashflowAccountTransactionsTypes = getCashflowAccountTransactionsTypes;
const transformCategorizeTransToCashflow = (uncategorizeTransactions, categorizeDTO) => {
    const uncategorizeTransaction = (0, lodash_1.first)(uncategorizeTransactions);
    const amount = (0, lodash_1.sumBy)(uncategorizeTransactions, 'amount');
    const amountAbs = Math.abs(amount);
    return {
        date: categorizeDTO.date,
        referenceNo: categorizeDTO.referenceNo,
        description: categorizeDTO.description,
        cashflowAccountId: uncategorizeTransaction.accountId,
        creditAccountId: categorizeDTO.creditAccountId,
        exchangeRate: categorizeDTO.exchangeRate || 1,
        currencyCode: categorizeDTO.currencyCode,
        amount: amountAbs,
        transactionNumber: categorizeDTO.transactionNumber,
        transactionType: categorizeDTO.transactionType,
        branchId: categorizeDTO?.branchId,
        publish: true,
    };
};
exports.transformCategorizeTransToCashflow = transformCategorizeTransToCashflow;
const validateUncategorizedTransactionsNotExcluded = (transactions) => {
    const excluded = transactions.filter((tran) => tran.isExcluded);
    if (excluded?.length > 0) {
        throw new ServiceError_1.ServiceError(constants_1.ERRORS.CANNOT_CATEGORIZE_EXCLUDED_TRANSACTION, '', {
            ids: excluded.map((t) => t.id),
        });
    }
};
exports.validateUncategorizedTransactionsNotExcluded = validateUncategorizedTransactionsNotExcluded;
const validateTransactionShouldBeCategorized = (uncategorizedTransaction) => {
    if (!uncategorizedTransaction.categorized) {
        throw new ServiceError_1.ServiceError(constants_1.ERRORS.TRANSACTION_NOT_CATEGORIZED);
    }
};
exports.validateTransactionShouldBeCategorized = validateTransactionShouldBeCategorized;
const getTransactionTypeLabel = (referenceType, transactionType) => {
    const _referenceType = (0, lodash_1.upperFirst)((0, lodash_1.camelCase)(referenceType));
    const _transactionType = (0, lodash_1.upperFirst)((0, lodash_1.camelCase)(transactionType));
    return (0, lodash_1.isObject)(constants_1.TransactionTypes[_referenceType])
        ? constants_1.TransactionTypes[_referenceType][_transactionType]
        : constants_1.TransactionTypes[_referenceType] || null;
};
exports.getTransactionTypeLabel = getTransactionTypeLabel;
const getCashflowTransactionFormattedType = (transactionType) => {
    const _transactionType = (0, lodash_1.upperFirst)((0, lodash_1.camelCase)(transactionType));
    return constants_1.CashflowTransactionTypes[_transactionType] || null;
};
exports.getCashflowTransactionFormattedType = getCashflowTransactionFormattedType;
//# sourceMappingURL=utils.js.map