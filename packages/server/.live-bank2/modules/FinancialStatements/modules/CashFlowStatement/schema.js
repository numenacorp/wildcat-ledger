"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CASH_FLOW_SCHEMA = void 0;
const accounts_1 = require("../../../../constants/accounts");
const Cashflow_types_1 = require("./Cashflow.types");
exports.CASH_FLOW_SCHEMA = [
    {
        id: Cashflow_types_1.CASH_FLOW_SECTION_ID.OPERATING,
        label: 'cash_flow_statement.operating_activities',
        sectionType: Cashflow_types_1.ICashFlowStatementSectionType.AGGREGATE,
        children: [
            {
                id: Cashflow_types_1.CASH_FLOW_SECTION_ID.NET_INCOME,
                label: 'cash_flow_statement.net_income',
                sectionType: Cashflow_types_1.ICashFlowStatementSectionType.NET_INCOME,
            },
            {
                id: Cashflow_types_1.CASH_FLOW_SECTION_ID.OPERATING_ACCOUNTS,
                label: 'cash_flow_statement.operating_accounts',
                sectionType: Cashflow_types_1.ICashFlowStatementSectionType.ACCOUNTS,
                accountsRelations: [
                    { type: accounts_1.ACCOUNT_TYPE.ACCOUNTS_RECEIVABLE, direction: 'mines' },
                    { type: accounts_1.ACCOUNT_TYPE.INVENTORY, direction: 'mines' },
                    { type: accounts_1.ACCOUNT_TYPE.NON_CURRENT_ASSET, direction: 'mines' },
                    { type: accounts_1.ACCOUNT_TYPE.ACCOUNTS_PAYABLE, direction: 'plus' },
                    { type: accounts_1.ACCOUNT_TYPE.CREDIT_CARD, direction: 'plus' },
                    { type: accounts_1.ACCOUNT_TYPE.TAX_PAYABLE, direction: 'plus' },
                    { type: accounts_1.ACCOUNT_TYPE.OTHER_CURRENT_ASSET, direction: 'mines' },
                    { type: accounts_1.ACCOUNT_TYPE.OTHER_CURRENT_LIABILITY, direction: 'plus' },
                    { type: accounts_1.ACCOUNT_TYPE.NON_CURRENT_LIABILITY, direction: 'plus' },
                ],
                showAlways: true,
            },
        ],
        footerLabel: 'cash_flow_statement.net_cash_operating',
    },
    {
        id: Cashflow_types_1.CASH_FLOW_SECTION_ID.INVESTMENT,
        sectionType: Cashflow_types_1.ICashFlowStatementSectionType.ACCOUNTS,
        label: 'cash_flow_statement.investment_activities',
        accountsRelations: [{ type: accounts_1.ACCOUNT_TYPE.FIXED_ASSET, direction: 'mines' }],
        footerLabel: 'cash_flow_statement.net_cash_investing',
    },
    {
        id: Cashflow_types_1.CASH_FLOW_SECTION_ID.FINANCIAL,
        label: 'cash_flow_statement.financial_activities',
        sectionType: Cashflow_types_1.ICashFlowStatementSectionType.ACCOUNTS,
        accountsRelations: [
            { type: accounts_1.ACCOUNT_TYPE.LOGN_TERM_LIABILITY, direction: 'plus' },
            { type: accounts_1.ACCOUNT_TYPE.EQUITY, direction: 'plus' },
        ],
        footerLabel: 'cash_flow_statement.net_cash_financing',
    },
    {
        id: Cashflow_types_1.CASH_FLOW_SECTION_ID.CASH_BEGINNING_PERIOD,
        sectionType: Cashflow_types_1.ICashFlowStatementSectionType.CASH_AT_BEGINNING,
        label: 'cash_flow_statement.cash_beginning_period',
        accountsRelations: [
            { type: accounts_1.ACCOUNT_TYPE.CASH, direction: 'plus' },
            { type: accounts_1.ACCOUNT_TYPE.BANK, direction: 'plus' },
        ],
    },
    {
        id: Cashflow_types_1.CASH_FLOW_SECTION_ID.NET_CASH_INCREASE,
        sectionType: Cashflow_types_1.ICashFlowStatementSectionType.TOTAL,
        equation: 'OPERATING + INVESTMENT + FINANCIAL',
        label: 'cash_flow_statement.net_cash_increase',
    },
    {
        id: Cashflow_types_1.CASH_FLOW_SECTION_ID.CASH_END_PERIOD,
        label: 'cash_flow_statement.cash_end_period',
        sectionType: Cashflow_types_1.ICashFlowStatementSectionType.TOTAL,
        equation: 'NET_CASH_INCREASE + CASH_BEGINNING_PERIOD',
    },
];
//# sourceMappingURL=schema.js.map