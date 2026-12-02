"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IAccountTransactionsGroupBy = exports.IFinancialDatePeriodsUnit = exports.BALANCE_SHEET_SCHEMA_NODE_ID = exports.BALANCE_SHEET_NODE_TYPE = exports.BALANCE_SHEET_SCHEMA_NODE_TYPE = void 0;
var BALANCE_SHEET_SCHEMA_NODE_TYPE;
(function (BALANCE_SHEET_SCHEMA_NODE_TYPE) {
    BALANCE_SHEET_SCHEMA_NODE_TYPE["AGGREGATE"] = "AGGREGATE";
    BALANCE_SHEET_SCHEMA_NODE_TYPE["ACCOUNTS"] = "ACCOUNTS";
    BALANCE_SHEET_SCHEMA_NODE_TYPE["ACCOUNT"] = "ACCOUNT";
    BALANCE_SHEET_SCHEMA_NODE_TYPE["NET_INCOME"] = "NET_INCOME";
})(BALANCE_SHEET_SCHEMA_NODE_TYPE || (exports.BALANCE_SHEET_SCHEMA_NODE_TYPE = BALANCE_SHEET_SCHEMA_NODE_TYPE = {}));
var BALANCE_SHEET_NODE_TYPE;
(function (BALANCE_SHEET_NODE_TYPE) {
    BALANCE_SHEET_NODE_TYPE["AGGREGATE"] = "AGGREGATE";
    BALANCE_SHEET_NODE_TYPE["ACCOUNTS"] = "ACCOUNTS";
    BALANCE_SHEET_NODE_TYPE["ACCOUNT"] = "ACCOUNT";
})(BALANCE_SHEET_NODE_TYPE || (exports.BALANCE_SHEET_NODE_TYPE = BALANCE_SHEET_NODE_TYPE = {}));
var BALANCE_SHEET_SCHEMA_NODE_ID;
(function (BALANCE_SHEET_SCHEMA_NODE_ID) {
    BALANCE_SHEET_SCHEMA_NODE_ID["ASSETS"] = "ASSETS";
    BALANCE_SHEET_SCHEMA_NODE_ID["CURRENT_ASSETS"] = "CURRENT_ASSETS";
    BALANCE_SHEET_SCHEMA_NODE_ID["CASH_EQUIVALENTS"] = "CASH_EQUIVALENTS";
    BALANCE_SHEET_SCHEMA_NODE_ID["ACCOUNTS_RECEIVABLE"] = "ACCOUNTS_RECEIVABLE";
    BALANCE_SHEET_SCHEMA_NODE_ID["NON_CURRENT_ASSET"] = "NON_CURRENT_ASSET";
    BALANCE_SHEET_SCHEMA_NODE_ID["FIXED_ASSET"] = "FIXED_ASSET";
    BALANCE_SHEET_SCHEMA_NODE_ID["OTHER_CURRENT_ASSET"] = "OTHER_CURRENT_ASSET";
    BALANCE_SHEET_SCHEMA_NODE_ID["INVENTORY"] = "INVENTORY";
    BALANCE_SHEET_SCHEMA_NODE_ID["LIABILITY_EQUITY"] = "LIABILITY_EQUITY";
    BALANCE_SHEET_SCHEMA_NODE_ID["LIABILITY"] = "LIABILITY";
    BALANCE_SHEET_SCHEMA_NODE_ID["CURRENT_LIABILITY"] = "CURRENT_LIABILITY";
    BALANCE_SHEET_SCHEMA_NODE_ID["LOGN_TERM_LIABILITY"] = "LOGN_TERM_LIABILITY";
    BALANCE_SHEET_SCHEMA_NODE_ID["NON_CURRENT_LIABILITY"] = "NON_CURRENT_LIABILITY";
    BALANCE_SHEET_SCHEMA_NODE_ID["EQUITY"] = "EQUITY";
    BALANCE_SHEET_SCHEMA_NODE_ID["NET_INCOME"] = "NET_INCOME";
})(BALANCE_SHEET_SCHEMA_NODE_ID || (exports.BALANCE_SHEET_SCHEMA_NODE_ID = BALANCE_SHEET_SCHEMA_NODE_ID = {}));
var IFinancialDatePeriodsUnit;
(function (IFinancialDatePeriodsUnit) {
    IFinancialDatePeriodsUnit["Day"] = "day";
    IFinancialDatePeriodsUnit["Week"] = "week";
    IFinancialDatePeriodsUnit["Month"] = "month";
    IFinancialDatePeriodsUnit["Year"] = "year";
})(IFinancialDatePeriodsUnit || (exports.IFinancialDatePeriodsUnit = IFinancialDatePeriodsUnit = {}));
var IAccountTransactionsGroupBy;
(function (IAccountTransactionsGroupBy) {
    IAccountTransactionsGroupBy["Quarter"] = "quarter";
    IAccountTransactionsGroupBy["Year"] = "year";
    IAccountTransactionsGroupBy["Day"] = "day";
    IAccountTransactionsGroupBy["Month"] = "month";
    IAccountTransactionsGroupBy["Week"] = "week";
})(IAccountTransactionsGroupBy || (exports.IAccountTransactionsGroupBy = IAccountTransactionsGroupBy = {}));
//# sourceMappingURL=BalanceSheet.types.js.map