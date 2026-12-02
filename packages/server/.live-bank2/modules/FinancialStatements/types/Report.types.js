"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IAccountTransactionsGroupBy = exports.IFinancialDatePeriodsUnit = exports.DEFAULT_REPORT_META = exports.ReportsAction = void 0;
var ReportsAction;
(function (ReportsAction) {
    ReportsAction["READ_BALANCE_SHEET"] = "read-balance-sheet";
    ReportsAction["READ_TRIAL_BALANCE_SHEET"] = "read-trial-balance-sheet";
    ReportsAction["READ_PROFIT_LOSS"] = "read-profit-loss";
    ReportsAction["READ_JOURNAL"] = "read-journal";
    ReportsAction["READ_GENERAL_LEDGET"] = "read-general-ledger";
    ReportsAction["READ_CASHFLOW"] = "read-cashflow";
    ReportsAction["READ_AR_AGING_SUMMARY"] = "read-ar-aging-summary";
    ReportsAction["READ_AP_AGING_SUMMARY"] = "read-ap-aging-summary";
    ReportsAction["READ_PURCHASES_BY_ITEMS"] = "read-purchases-by-items";
    ReportsAction["READ_SALES_BY_ITEMS"] = "read-sales-by-items";
    ReportsAction["READ_CUSTOMERS_TRANSACTIONS"] = "read-customers-transactions";
    ReportsAction["READ_VENDORS_TRANSACTIONS"] = "read-vendors-transactions";
    ReportsAction["READ_CUSTOMERS_SUMMARY_BALANCE"] = "read-customers-summary-balance";
    ReportsAction["READ_VENDORS_SUMMARY_BALANCE"] = "read-vendors-summary-balance";
    ReportsAction["READ_INVENTORY_VALUATION_SUMMARY"] = "read-inventory-valuation-summary";
    ReportsAction["READ_INVENTORY_SUMMARY"] = "read-inventory-summary";
    ReportsAction["READ_INVENTORY_ITEM_DETAILS"] = "read-inventory-item-details";
    ReportsAction["READ_CASHFLOW_ACCOUNT_TRANSACTION"] = "read-cashflow-account-transactions";
    ReportsAction["READ_SALES_TAX_LIABILITY_SUMMARY"] = "read-sales-tax-liability-summary";
})(ReportsAction || (exports.ReportsAction = ReportsAction = {}));
exports.DEFAULT_REPORT_META = {
    dateFormat: 'YYYY MMM DD',
};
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
//# sourceMappingURL=Report.types.js.map