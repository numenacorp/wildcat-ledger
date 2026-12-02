"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetFiltering = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const lodash_1 = require("lodash");
const BalanceSheet_types_1 = require("./BalanceSheet.types");
const FinancialFilter_1 = require("../../common/FinancialFilter");
const BalanceSheetBase_1 = require("./BalanceSheetBase");
const FinancialSheetStructure_1 = require("../../common/FinancialSheetStructure");
const BalanceSheetFiltering = (Base) => class extends (0, function_1.flow)(FinancialFilter_1.FinancialFilter, FinancialSheetStructure_1.FinancialSheetStructure, BalanceSheetBase_1.BalanceSheetBase)(Base) {
    constructor() {
        super(...arguments);
        this.accountNoneZeroNodesFilterDetarminer = (node) => {
            return (0, fp_1.ifElse)(this.isNodeType(BalanceSheet_types_1.BALANCE_SHEET_NODE_TYPE.ACCOUNT), this.isNodeNoneZero, (0, function_1.constant)(true))(node);
        };
        this.isAccountNodeHasTransactions = (node) => {
            const accountIds = this.repository.getAccountsIdsIncludingChildren(node.id);
            return !this.repository.totalAccountsLedger
                .whereAccountsIds(accountIds)
                .isEmpty();
        };
        this.accountNoneTransFilterDetarminer = (node) => {
            return (0, fp_1.ifElse)(this.isNodeType(BalanceSheet_types_1.BALANCE_SHEET_NODE_TYPE.ACCOUNT), this.isAccountNodeHasTransactions, (0, function_1.constant)(true))(node);
        };
        this.accountsNoneZeroNodesFilter = (nodes) => {
            return this.filterNodesDeep(nodes, this.accountNoneZeroNodesFilterDetarminer);
        };
        this.accountsNoneTransactionsNodesFilter = (nodes) => {
            return this.filterNodesDeep(nodes, this.accountNoneTransFilterDetarminer);
        };
        this.aggregateNoneChildrenFilterDetarminer = (node) => {
            const isAggregateOrAccounts = this.isNodeType(BalanceSheet_types_1.BALANCE_SHEET_NODE_TYPE.AGGREGATE)(node) ||
                this.isNodeType(BalanceSheet_types_1.BALANCE_SHEET_NODE_TYPE.ACCOUNTS)(node);
            const schemaNode = this.getSchemaNodeById(node.id);
            const isSchemaAlwaysShow = (0, lodash_1.get)(schemaNode, 'alwaysShow', false);
            return isAggregateOrAccounts && !isSchemaAlwaysShow
                ? this.isNodeHasChildren(node)
                : true;
        };
        this.aggregateNoneChildrenFilter = (nodes) => {
            return this.filterNodesDeep2(this.aggregateNoneChildrenFilterDetarminer, nodes);
        };
        this.filterNoneZeroNodesCompose = (nodes) => {
            return (0, function_1.flow)(this.accountsNoneZeroNodesFilter, this.aggregateNoneChildrenFilter)(nodes);
        };
        this.filterNoneTransNodesCompose = (nodes) => {
            return (0, function_1.flow)(this.accountsNoneTransactionsNodesFilter, this.aggregateNoneChildrenFilter)(nodes);
        };
        this.supressNodesWhenAccountsTransactionsEmpty = (nodes) => {
            return this.repository.totalAccountsLedger.isEmpty() ? [] : nodes;
        };
        this.reportFilterPlugin = (nodes) => {
            return (0, function_1.flow)((0, fp_1.when)((0, function_1.constant)(this.query.noneTransactions), this.filterNoneTransNodesCompose), (0, fp_1.when)((0, function_1.constant)(this.query.noneZero), this.filterNoneZeroNodesCompose), this.supressNodesWhenAccountsTransactionsEmpty)(nodes);
        };
    }
};
exports.BalanceSheetFiltering = BalanceSheetFiltering;
//# sourceMappingURL=BalanceSheetFiltering.js.map