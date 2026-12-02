"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetAccounts = void 0;
const function_1 = require("fp-ts/function");
const A = require("fp-ts/Array");
const fp_1 = require("../../../../common/fp");
const lodash_1 = require("lodash");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const BalanceSheet_types_1 = require("./BalanceSheet.types");
const BalanceSheetNetIncome_1 = require("./BalanceSheetNetIncome");
const BalanceSheetFiltering_1 = require("./BalanceSheetFiltering");
const BalanceSheetDatePeriods_1 = require("./BalanceSheetDatePeriods");
const BalanceSheetComparsionPreviousPeriod_1 = require("./BalanceSheetComparsionPreviousPeriod");
const BalanceSheetComparsionPreviousYear_1 = require("./BalanceSheetComparsionPreviousYear");
const BalanceSheetPercentage_1 = require("./BalanceSheetPercentage");
const BalanceSheetSchema_1 = require("./BalanceSheetSchema");
const BalanceSheetBase_1 = require("./BalanceSheetBase");
const flat_to_nested_array_1 = require("../../../../utils/flat-to-nested-array");
const BalanceSheetAccounts = (Base) => class extends (0, function_1.flow)(BalanceSheetNetIncome_1.BalanceSheetNetIncome, BalanceSheetFiltering_1.BalanceSheetFiltering, BalanceSheetDatePeriods_1.BalanceSheetDatePeriods, BalanceSheetComparsionPreviousPeriod_1.BalanceSheetComparsionPreviousPeriod, BalanceSheetComparsionPreviousYear_1.BalanceSheetComparsionPreviousYear, BalanceSheetPercentage_1.BalanceSheetPercentage, BalanceSheetSchema_1.BalanceSheetSchema, BalanceSheetBase_1.BalanceSheetBase, FinancialSheetStructure_1.FinancialSheetStructure)(Base) {
    constructor() {
        super(...arguments);
        this.getAccountsByAccountTypes = (accountsTypes) => {
            const mapAccountsByTypes = (accountTypes) => A.map((accountType) => (0, lodash_1.defaultTo)(this.repository.accountsByType.get(accountType), []))(accountTypes);
            return A.flatten(mapAccountsByTypes(accountsTypes));
        };
        this.reportSchemaAccountNodeMapper = (account) => {
            const accountIds = this.repository.getAccountsIdsIncludingChildren(account.id);
            const total = this.repository.totalAccountsLedger
                .whereAccountsIds(accountIds)
                .getClosingBalance();
            return {
                id: account.id,
                index: account.index,
                name: account.name,
                code: account.code,
                total: this.getAmountMeta(total),
                nodeType: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNT,
            };
        };
        this.reportSchemaAccountNodeComposer = (account) => {
            return (0, function_1.flow)(this.reportSchemaAccountNodeMapper, (0, fp_1.when)(this.query.isDatePeriodsColumnsType, this.assocAccountNodeDatePeriods), (0, fp_1.when)(this.query.isPreviousPeriodActive, this.previousPeriodAccountNodeComposer), (0, fp_1.when)(this.query.isPreviousYearActive, this.previousYearAccountNodeComposer))(account);
        };
        this.getAccountsNodesByAccountTypes = (accountsTypes) => {
            const accounts = this.getAccountsByAccountTypes(accountsTypes);
            const accountsTree = (0, flat_to_nested_array_1.flatToNestedArray)(accounts, {
                id: 'id',
                parentId: 'parentAccountId',
            });
            return this.mapNodesDeep(accountsTree, this.reportSchemaAccountNodeComposer);
        };
        this.reportSchemaAccountsNodeMapper = (node) => {
            const accounts = this.getAccountsNodesByAccountTypes(node.accountsTypes);
            const children = (0, lodash_1.toArray)(node?.children);
            return {
                id: node.id,
                name: this.i18n.t(node.name),
                nodeType: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNTS,
                type: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNTS,
                children: [...accounts, ...children],
                total: this.getTotalAmountMeta(0),
            };
        };
        this.reportAccountSchemaParser = (node) => {
            return (0, function_1.flow)((0, fp_1.when)(this.isSchemaNodeType(BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.ACCOUNTS), this.reportSchemaAccountsNodeMapper))(node);
        };
        this.accountsSchemaParser = (nodes) => {
            return this.mapNodesDeepReverse(nodes, this.reportAccountSchemaParser);
        };
    }
};
exports.BalanceSheetAccounts = BalanceSheetAccounts;
//# sourceMappingURL=BalanceSheetAccounts.js.map