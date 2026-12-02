"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankRuleAssignCategory = exports.BankRuleApplyIfTransactionType = exports.BankRuleConditionType = exports.BankRuleConditionComparator = exports.BankRuleConditionField = void 0;
var BankRuleConditionField;
(function (BankRuleConditionField) {
    BankRuleConditionField["Amount"] = "amount";
    BankRuleConditionField["Description"] = "description";
    BankRuleConditionField["Payee"] = "payee";
})(BankRuleConditionField || (exports.BankRuleConditionField = BankRuleConditionField = {}));
var BankRuleConditionComparator;
(function (BankRuleConditionComparator) {
    BankRuleConditionComparator["Contains"] = "contains";
    BankRuleConditionComparator["Equals"] = "equals";
    BankRuleConditionComparator["Equal"] = "equal";
    BankRuleConditionComparator["NotContain"] = "not_contains";
    BankRuleConditionComparator["Bigger"] = "bigger";
    BankRuleConditionComparator["BiggerOrEqual"] = "bigger_or_equal";
    BankRuleConditionComparator["Smaller"] = "smaller";
    BankRuleConditionComparator["SmallerOrEqual"] = "smaller_or_equal";
})(BankRuleConditionComparator || (exports.BankRuleConditionComparator = BankRuleConditionComparator = {}));
var BankRuleConditionType;
(function (BankRuleConditionType) {
    BankRuleConditionType["Or"] = "or";
    BankRuleConditionType["And"] = "and";
})(BankRuleConditionType || (exports.BankRuleConditionType = BankRuleConditionType = {}));
var BankRuleApplyIfTransactionType;
(function (BankRuleApplyIfTransactionType) {
    BankRuleApplyIfTransactionType["Deposit"] = "deposit";
    BankRuleApplyIfTransactionType["Withdrawal"] = "withdrawal";
})(BankRuleApplyIfTransactionType || (exports.BankRuleApplyIfTransactionType = BankRuleApplyIfTransactionType = {}));
var BankRuleAssignCategory;
(function (BankRuleAssignCategory) {
    BankRuleAssignCategory["InterestIncome"] = "InterestIncome";
    BankRuleAssignCategory["OtherIncome"] = "OtherIncome";
    BankRuleAssignCategory["Deposit"] = "Deposit";
    BankRuleAssignCategory["Expense"] = "Expense";
    BankRuleAssignCategory["OwnerDrawings"] = "OwnerDrawings";
})(BankRuleAssignCategory || (exports.BankRuleAssignCategory = BankRuleAssignCategory = {}));
//# sourceMappingURL=types.js.map