"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBalanceSheetSchema = exports.BalanceSheetSchema = void 0;
const BalanceSheet_types_1 = require("./BalanceSheet.types");
const FinancialSchema_1 = require("../../common/FinancialSchema");
const accounts_1 = require("../../../../constants/accounts");
const BalanceSheetSchema = (Base) => class extends (0, FinancialSchema_1.FinancialSchema)(Base) {
    constructor() {
        super(...arguments);
        this.getSchema = () => {
            return (0, exports.getBalanceSheetSchema)();
        };
    }
};
exports.BalanceSheetSchema = BalanceSheetSchema;
const getBalanceSheetSchema = () => [
    {
        name: 'balance_sheet.assets',
        id: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_ID.ASSETS,
        type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.AGGREGATE,
        children: [
            {
                name: 'balance_sheet.current_asset',
                id: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_ID.CURRENT_ASSETS,
                type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.AGGREGATE,
                children: [
                    {
                        name: 'balance_sheet.cash_and_cash_equivalents',
                        id: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_ID.CASH_EQUIVALENTS,
                        type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNTS,
                        accountsTypes: [accounts_1.ACCOUNT_TYPE.CASH, accounts_1.ACCOUNT_TYPE.BANK],
                    },
                    {
                        name: 'balance_sheet.accounts_receivable',
                        id: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_ID.ACCOUNTS_RECEIVABLE,
                        type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNTS,
                        accountsTypes: [accounts_1.ACCOUNT_TYPE.ACCOUNTS_RECEIVABLE],
                    },
                    {
                        name: 'balance_sheet.inventory',
                        id: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_ID.INVENTORY,
                        type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNTS,
                        accountsTypes: [accounts_1.ACCOUNT_TYPE.INVENTORY],
                    },
                    {
                        name: 'balance_sheet.other_current_assets',
                        id: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_ID.OTHER_CURRENT_ASSET,
                        type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNTS,
                        accountsTypes: [accounts_1.ACCOUNT_TYPE.OTHER_CURRENT_ASSET],
                    },
                ],
                alwaysShow: true,
            },
            {
                name: 'balance_sheet.fixed_asset',
                id: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_ID.FIXED_ASSET,
                type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNTS,
                accountsTypes: [accounts_1.ACCOUNT_TYPE.FIXED_ASSET],
            },
            {
                name: 'balance_sheet.non_current_assets',
                id: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_ID.NON_CURRENT_ASSET,
                type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNTS,
                accountsTypes: [accounts_1.ACCOUNT_TYPE.NON_CURRENT_ASSET],
            },
        ],
        alwaysShow: true,
    },
    {
        name: 'balance_sheet.liabilities_and_equity',
        id: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_ID.LIABILITY_EQUITY,
        type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.AGGREGATE,
        children: [
            {
                name: 'balance_sheet.liabilities',
                id: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_ID.LIABILITY,
                type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.AGGREGATE,
                children: [
                    {
                        name: 'balance_sheet.current_liabilities',
                        id: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_ID.CURRENT_LIABILITY,
                        type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNTS,
                        accountsTypes: [
                            accounts_1.ACCOUNT_TYPE.ACCOUNTS_PAYABLE,
                            accounts_1.ACCOUNT_TYPE.TAX_PAYABLE,
                            accounts_1.ACCOUNT_TYPE.CREDIT_CARD,
                            accounts_1.ACCOUNT_TYPE.OTHER_CURRENT_LIABILITY,
                        ],
                    },
                    {
                        name: 'balance_sheet.long_term_liabilities',
                        id: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_ID.LOGN_TERM_LIABILITY,
                        type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNTS,
                        accountsTypes: [accounts_1.ACCOUNT_TYPE.LOGN_TERM_LIABILITY],
                    },
                    {
                        name: 'balance_sheet.non_current_liabilities',
                        id: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_ID.NON_CURRENT_LIABILITY,
                        type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNTS,
                        accountsTypes: [accounts_1.ACCOUNT_TYPE.NON_CURRENT_LIABILITY],
                    },
                ],
            },
            {
                name: 'balance_sheet.equity',
                id: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_ID.EQUITY,
                type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNTS,
                accountsTypes: [accounts_1.ACCOUNT_TYPE.EQUITY],
                children: [
                    {
                        name: 'balance_sheet.net_income',
                        id: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_ID.NET_INCOME,
                        type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.NET_INCOME,
                    },
                ],
            },
        ],
        alwaysShow: true,
    },
];
exports.getBalanceSheetSchema = getBalanceSheetSchema;
//# sourceMappingURL=BalanceSheetSchema.js.map