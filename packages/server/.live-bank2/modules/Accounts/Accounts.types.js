"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaxRateAction = exports.AccountAction = exports.IAccountsStructureType = exports.AccountNormal = void 0;
var AccountNormal;
(function (AccountNormal) {
    AccountNormal["DEBIT"] = "debit";
    AccountNormal["CREDIT"] = "credit";
})(AccountNormal || (exports.AccountNormal = AccountNormal = {}));
var IAccountsStructureType;
(function (IAccountsStructureType) {
    IAccountsStructureType["Tree"] = "tree";
    IAccountsStructureType["Flat"] = "flat";
})(IAccountsStructureType || (exports.IAccountsStructureType = IAccountsStructureType = {}));
var AccountAction;
(function (AccountAction) {
    AccountAction["CREATE"] = "Create";
    AccountAction["EDIT"] = "Edit";
    AccountAction["DELETE"] = "Delete";
    AccountAction["VIEW"] = "View";
    AccountAction["TransactionsLocking"] = "TransactionsLocking";
})(AccountAction || (exports.AccountAction = AccountAction = {}));
var TaxRateAction;
(function (TaxRateAction) {
    TaxRateAction["CREATE"] = "Create";
    TaxRateAction["EDIT"] = "Edit";
    TaxRateAction["DELETE"] = "Delete";
    TaxRateAction["VIEW"] = "View";
})(TaxRateAction || (exports.TaxRateAction = TaxRateAction = {}));
//# sourceMappingURL=Accounts.types.js.map