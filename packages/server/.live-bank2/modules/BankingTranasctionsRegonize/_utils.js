"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bankRulesMatchTransaction = exports.getApplicableBankRules = void 0;
const lodash_1 = require("lodash");
const types_1 = require("../BankRules/types");
const conditionsMatch = (transaction, conditions, conditionsType = types_1.BankRuleConditionType.And) => {
    const method = conditionsType === types_1.BankRuleConditionType.And ? 'every' : 'some';
    return conditions[method]((condition) => {
        switch (determineFieldType(condition.field)) {
            case 'number':
                return matchNumberCondition(transaction, condition);
            case 'text':
                return matchTextCondition(transaction, condition);
            default:
                return false;
        }
    });
};
const matchNumberCondition = (transaction, condition) => {
    const conditionValue = parseFloat(condition.value);
    const transactionAmount = condition.field === 'amount'
        ? Math.abs(transaction[condition.field])
        : transaction[condition.field];
    switch (condition.comparator) {
        case types_1.BankRuleConditionComparator.Equals:
        case types_1.BankRuleConditionComparator.Equal:
            return transactionAmount === conditionValue;
        case types_1.BankRuleConditionComparator.BiggerOrEqual:
            return transactionAmount >= conditionValue;
        case types_1.BankRuleConditionComparator.Bigger:
            return transactionAmount > conditionValue;
        case types_1.BankRuleConditionComparator.Smaller:
            return transactionAmount < conditionValue;
        case types_1.BankRuleConditionComparator.SmallerOrEqual:
            return transactionAmount <= conditionValue;
        default:
            return false;
    }
};
const matchTextCondition = (transaction, condition) => {
    const transactionValue = transaction[condition.field];
    switch (condition.comparator) {
        case types_1.BankRuleConditionComparator.Equals:
        case types_1.BankRuleConditionComparator.Equal:
            return transactionValue === condition.value;
        case types_1.BankRuleConditionComparator.Contains:
            const fieldValue = (0, lodash_1.lowerCase)(transactionValue);
            const conditionValue = (0, lodash_1.lowerCase)(condition.value);
            return fieldValue.includes(conditionValue);
        case types_1.BankRuleConditionComparator.NotContain:
            return !transactionValue?.includes(condition.value.toString());
        default:
            return false;
    }
};
const matchTransactionType = (bankRule, transaction) => {
    return ((transaction.isDepositTransaction &&
        bankRule.applyIfTransactionType ===
            types_1.BankRuleApplyIfTransactionType.Deposit) ||
        (transaction.isWithdrawalTransaction &&
            bankRule.applyIfTransactionType ===
                types_1.BankRuleApplyIfTransactionType.Withdrawal));
};
const getApplicableBankRules = (bankRules, accountId) => {
    const accountBankRules = bankRules.filter((rule) => rule.applyIfAccountId != null &&
        Number(rule.applyIfAccountId) === Number(accountId));
    const allAccountsBankRules = bankRules.filter((rule) => rule.applyIfAccountId == null);
    return [...accountBankRules, ...allAccountsBankRules].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
};
exports.getApplicableBankRules = getApplicableBankRules;
const bankRulesMatchTransaction = (transaction, bankRules = []) => {
    return bankRules.find((rule) => {
        return (matchTransactionType(rule, transaction) &&
            conditionsMatch(transaction, rule.conditions, rule.conditionsType));
    });
};
exports.bankRulesMatchTransaction = bankRulesMatchTransaction;
const determineFieldType = (field) => {
    switch (field) {
        case 'amount':
            return 'number';
        case 'description':
        case 'payee':
        default:
            return 'text';
    }
};
//# sourceMappingURL=_utils.js.map