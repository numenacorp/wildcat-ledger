"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SALES_TAX_LIABILITY_COLUMN_KEYS = exports.INVENTORY_ITEM_DETAILS_COLUMN_KEYS = exports.INVENTORY_SUMMARY_COLUMN_KEYS = exports.INVENTORY_VALUATION_COLUMN_KEYS = exports.PURCHASES_BY_ITEMS_COLUMN_KEYS = exports.SALES_BY_ITEMS_COLUMN_KEYS = exports.CONTACT_BALANCE_COLUMN_KEYS = exports.JOURNAL_COLUMN_KEYS = exports.GENERAL_LEDGER_COLUMN_KEYS = exports.AGING_SUMMARY_COLUMN_KEYS = exports.CASH_FLOW_COLUMN_KEYS = exports.TRIAL_BALANCE_COLUMN_KEYS = exports.PROFIT_LOSS_COLUMN_KEYS = exports.BALANCE_SHEET_COLUMN_KEYS = exports.COMPARISON_COLUMN_KEYS = void 0;
exports.COMPARISON_COLUMN_KEYS = {
    PREVIOUS_PERIOD: 'previous_period',
    PREVIOUS_PERIOD_CHANGE: 'previous_period_change',
    PREVIOUS_PERIOD_PERCENTAGE: 'previous_period_percentage',
    PREVIOUS_YEAR: 'previous_year',
    PREVIOUS_YEAR_CHANGE: 'previous_year_change',
    PREVIOUS_YEAR_PERCENTAGE: 'previous_year_percentage',
};
exports.BALANCE_SHEET_COLUMN_KEYS = {
    NAME: 'name',
    TOTAL: 'total',
    ...exports.COMPARISON_COLUMN_KEYS,
    PERCENTAGE_OF_COLUMN: 'percentage_of_column',
    PERCENTAGE_OF_ROW: 'percentage_of_row',
};
exports.PROFIT_LOSS_COLUMN_KEYS = {
    NAME: 'name',
    TOTAL: 'total',
    ...exports.COMPARISON_COLUMN_KEYS,
    PERCENTAGE_OF_INCOME: 'percentage_income',
    PERCENTAGE_OF_EXPENSES: 'percentage_expenses',
    PERCENTAGE_OF_COLUMN: 'percentage_column',
    PERCENTAGE_OF_ROW: 'percentage_row',
};
exports.TRIAL_BALANCE_COLUMN_KEYS = {
    ACCOUNT: 'account',
    DEBIT: 'debit',
    CREDIT: 'credit',
    TOTAL: 'total',
};
exports.CASH_FLOW_COLUMN_KEYS = {
    NAME: 'name',
    TOTAL: 'total',
};
exports.AGING_SUMMARY_COLUMN_KEYS = {
    CUSTOMER_NAME: 'customer_name',
    VENDOR_NAME: 'vendor_name',
    CURRENT: 'current',
    TOTAL: 'total',
    AGING_PERIOD: 'aging_period',
};
exports.GENERAL_LEDGER_COLUMN_KEYS = {
    DATE: 'date',
    ACCOUNT_NAME: 'account_name',
    REFERENCE_TYPE: 'reference_type',
    REFERENCE_NUMBER: 'reference_number',
    DESCRIPTION: 'description',
    CREDIT: 'credit',
    DEBIT: 'debit',
    AMOUNT: 'amount',
    RUNNING_BALANCE: 'running_balance',
};
exports.JOURNAL_COLUMN_KEYS = {
    DATE: 'date',
    TRANSACTION_TYPE: 'transaction_type',
    TRANSACTION_NUMBER: 'transaction_number',
    DESCRIPTION: 'description',
    ACCOUNT_CODE: 'account_code',
    ACCOUNT_NAME: 'account_name',
    DEBIT: 'debit',
    CREDIT: 'credit',
};
exports.CONTACT_BALANCE_COLUMN_KEYS = {
    NAME: 'name',
    TOTAL: 'total',
    PERCENTAGE_OF_COLUMN: 'percentage_of_column',
};
exports.SALES_BY_ITEMS_COLUMN_KEYS = {
    ITEM_NAME: 'item_name',
    SOLD_QUANTITY: 'sold_quantity',
    SOLD_AMOUNT: 'sold_amount',
    AVERAGE_PRICE: 'average_price',
};
exports.PURCHASES_BY_ITEMS_COLUMN_KEYS = {
    ITEM_NAME: 'item_name',
    QUANTITY_PURCHASES: 'quantity_purchases',
    PURCHASE_AMOUNT: 'purchase_amount',
    AVERAGE_COST: 'average_cost',
};
exports.INVENTORY_VALUATION_COLUMN_KEYS = {
    ITEM_NAME: 'item_name',
    QUANTITY: 'quantity',
    VALUATION: 'valuation',
    AVERAGE: 'average',
};
exports.INVENTORY_SUMMARY_COLUMN_KEYS = {
    ITEM_NAME: 'item_name',
    OPENING_STOCK: 'opening_stock',
    QUANTITY_IN: 'quantity_in',
    QUANTITY_OUT: 'quantity_out',
    CLOSING_STOCK: 'closing_stock',
};
exports.INVENTORY_ITEM_DETAILS_COLUMN_KEYS = {
    DATE: 'date',
    TRANSACTION_TYPE: 'transaction_type',
    TRANSACTION_ID: 'transaction_id',
    QUANTITY: 'quantity',
    RATE: 'rate',
    TOTAL: 'total',
    VALUE: 'value',
    PROFIT_MARGIN: 'profit_margin',
    RUNNING_QUANTITY: 'running_quantity',
    RUNNING_VALUE: 'running_value',
};
exports.SALES_TAX_LIABILITY_COLUMN_KEYS = {
    TAX_NAME: 'taxName',
    TAX_PERCENTAGE: 'taxPercentage',
    TAXABLE_AMOUNT: 'taxableAmount',
    COLLECTED_TAX: 'collectedTax',
    TAX_RATE: 'taxRate',
};
//# sourceMappingURL=tableColumnKeys.js.map