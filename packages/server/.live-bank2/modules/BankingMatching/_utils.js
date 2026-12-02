"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUncategorizedTransactionsExcluded = exports.validateUncategorizedTransactionsNotMatched = exports.sumUncategorizedTransactions = exports.sumMatchTranasctions = exports.sortClosestMatchTransactions = void 0;
const moment = require("moment");
const R = require("ramda");
const lodash_1 = require("lodash");
const types_1 = require("./types");
const ServiceError_1 = require("../Items/ServiceError");
const sortClosestMatchTransactions = (amount, date, matches) => {
    return R.sortWith([
        R.ascend((match) => Math.abs(match.amount - amount)),
        R.ascend((match) => Math.abs(moment(match.date).diff(moment(date), 'days'))),
    ])(matches);
};
exports.sortClosestMatchTransactions = sortClosestMatchTransactions;
const sumMatchTranasctions = (transactions) => {
    const total = transactions.reduce((sum, item) => {
        const amount = parseFloat(item.amount) || 0;
        const multiplier = item.transactionNormal === 'debit' ? 1 : -1;
        return sum + multiplier * amount;
    }, 0);
    return (0, lodash_1.round)(total, 2);
};
exports.sumMatchTranasctions = sumMatchTranasctions;
const sumUncategorizedTransactions = (uncategorizedTransactions) => {
    const total = (0, lodash_1.sumBy)(uncategorizedTransactions, 'amount');
    return (0, lodash_1.round)(total, 2);
};
exports.sumUncategorizedTransactions = sumUncategorizedTransactions;
const validateUncategorizedTransactionsNotMatched = (uncategorizedTransactions) => {
    const matchedTransactions = uncategorizedTransactions.filter((trans) => !(0, lodash_1.isEmpty)(trans.matchedBankTransactions));
    if (matchedTransactions.length > 0) {
        throw new ServiceError_1.ServiceError(types_1.ERRORS.TRANSACTION_ALREADY_MATCHED, '', {
            matchedTransactionsIds: matchedTransactions?.map((m) => m.id),
        });
    }
};
exports.validateUncategorizedTransactionsNotMatched = validateUncategorizedTransactionsNotMatched;
const validateUncategorizedTransactionsExcluded = (uncategorizedTransactions) => {
    const excludedTransactions = uncategorizedTransactions.filter((trans) => trans.excluded);
    if (excludedTransactions.length > 0) {
        throw new ServiceError_1.ServiceError(types_1.ERRORS.CANNOT_MATCH_EXCLUDED_TRANSACTION, '', {
            excludedTransactionsIds: excludedTransactions.map((e) => e.id),
        });
    }
};
exports.validateUncategorizedTransactionsExcluded = validateUncategorizedTransactionsExcluded;
//# sourceMappingURL=_utils.js.map