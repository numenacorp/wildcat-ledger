"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfitLossSheetFilter = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const lodash_1 = require("lodash");
const ProfitLossSheetBase_1 = require("./ProfitLossSheetBase");
const FinancialFilter_1 = require("../../common/FinancialFilter");
const ProfitLossSheet_types_1 = require("./ProfitLossSheet.types");
const ProfitLossSheetFilter = (Base) => class extends (0, function_1.flow)(FinancialFilter_1.FinancialFilter, ProfitLossSheetBase_1.ProfitLossSheetBase)(Base) {
    constructor() {
        super(...arguments);
        this.accountNoneZeroNodesFilterDetarminer = (node) => {
            return (0, fp_1.ifElse)(this.isNodeType(ProfitLossSheet_types_1.ProfitLossNodeType.ACCOUNT), this.isNodeNoneZero, (0, function_1.constant)(true))(node);
        };
        this.isAccountNodeHasTransactions = (node) => {
            const accountIds = this.repository.getAccountsIdsIncludingChildren(node.id);
            return !this.repository.totalAccountsLedger
                .whereAccountsIds(accountIds)
                .isEmpty();
        };
        this.accountNoneTransFilterDetarminer = (node) => {
            return (0, fp_1.ifElse)(this.isNodeType(ProfitLossSheet_types_1.ProfitLossNodeType.ACCOUNT), this.isAccountNodeHasTransactions, (0, function_1.constant)(true))(node);
        };
        this.accountsNoneZeroNodesFilter = (nodes) => {
            return this.filterNodesDeep(nodes, this.accountNoneZeroNodesFilterDetarminer);
        };
        this.accountsNoneTransactionsNodesFilter = (nodes) => {
            return this.filterNodesDeep(nodes, this.accountNoneTransFilterDetarminer);
        };
        this.aggregateNoneChildrenFilterDetarminer = (node) => {
            const schemaNode = this.getSchemaNodeById(node.id);
            const isAggregateNode = this.isNodeType(ProfitLossSheet_types_1.ProfitLossNodeType.ACCOUNTS)(node);
            const isSchemaAlwaysShow = (0, lodash_1.get)(schemaNode, 'alwaysShow', false);
            return isAggregateNode && !isSchemaAlwaysShow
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
        this.supressNodesWhenRangeTransactionsEmpty = (nodes) => {
            return this.repository.totalAccountsLedger.isEmpty() ? [] : nodes;
        };
        this.reportFilterPlugin = (nodes) => {
            return (0, function_1.flow)((0, fp_1.when)(() => this.query.noneTransactions, this.filterNoneTransNodesCompose), (0, fp_1.when)(() => this.query.noneZero, this.filterNoneZeroNodesCompose), this.supressNodesWhenRangeTransactionsEmpty)(nodes);
        };
    }
};
exports.ProfitLossSheetFilter = ProfitLossSheetFilter;
//# sourceMappingURL=ProfitLossSheetFilter.js.map