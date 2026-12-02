"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateTransactionShouldBeExcluded = exports.validateTransactionNotExcluded = exports.validateTransactionNotCategorized = void 0;
const ServiceError_1 = require("../../Items/ServiceError");
const ERRORS = {
    TRANSACTION_ALREADY_CATEGORIZED: 'TRANSACTION_ALREADY_CATEGORIZED',
    TRANSACTION_ALREADY_EXCLUDED: 'TRANSACTION_ALREADY_EXCLUDED',
    TRANSACTION_NOT_EXCLUDED: 'TRANSACTION_NOT_EXCLUDED',
};
const validateTransactionNotCategorized = (transaction) => {
    if (transaction.categorized) {
        throw new ServiceError_1.ServiceError(ERRORS.TRANSACTION_ALREADY_CATEGORIZED);
    }
};
exports.validateTransactionNotCategorized = validateTransactionNotCategorized;
const validateTransactionNotExcluded = (transaction) => {
    if (transaction.isExcluded) {
        throw new ServiceError_1.ServiceError(ERRORS.TRANSACTION_ALREADY_EXCLUDED);
    }
};
exports.validateTransactionNotExcluded = validateTransactionNotExcluded;
const validateTransactionShouldBeExcluded = (transaction) => {
    if (!transaction.isExcluded) {
        throw new ServiceError_1.ServiceError(ERRORS.TRANSACTION_NOT_EXCLUDED);
    }
};
exports.validateTransactionShouldBeExcluded = validateTransactionShouldBeExcluded;
//# sourceMappingURL=utils.js.map