"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfitLossSheetPreviousPeriod = void 0;
const function_1 = require("fp-ts/function");
const A = require("fp-ts/Array");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const FinancialPreviousPeriod_1 = require("../../common/FinancialPreviousPeriod");
const ProfitLossSheetPreviousPeriod = (Base) => class extends (0, function_1.flow)(FinancialPreviousPeriod_1.FinancialPreviousPeriod)(Base) {
    constructor() {
        super(...arguments);
        this.assocPreviousPeriodTotalAccountNode = (node) => {
            const accountIds = this.repository.getAccountsIdsIncludingChildren(node.id);
            const total = this.repository.PPTotalAccountsLedger.whereAccountsIds(accountIds).getClosingBalance();
            return (0, fp_1.assoc)('previousPeriod', this.getAmountMeta(total), node);
        };
        this.previousPeriodAccountNodeCompose = (accountNode) => {
            return (0, function_1.flow)(this.assocPreviousPeriodTotalAccountNode, (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, this.assocPreviousPeriodChangeNode), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, this.assocPreviousPeriodPercentageNode), (0, fp_1.when)(this.isNodeHasHorizTotals, this.assocPreviousPeriodAccountHorizNodeCompose))(accountNode);
        };
        this.assocPreviousPeriodTotalAggregateNode = (node) => {
            const total = (0, lodash_1.sumBy)(node.children, 'previousPeriod.amount');
            return (0, fp_1.assoc)('previousPeriod', this.getTotalAmountMeta(total), node);
        };
        this.previousPeriodAggregateNodeCompose = (accountNode) => {
            return (0, function_1.flow)(this.assocPreviousPeriodTotalAggregateNode, (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, this.assocPreviousPeriodTotalChangeNode), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, this.assocPreviousPeriodTotalPercentageNode), (0, fp_1.when)(this.isNodeHasHorizTotals, this.assocPreviousPeriodAggregateHorizNode))(accountNode);
        };
        this.assocPreviousPeriodTotalEquationNode = (accNodes, equation) => (node) => {
            const previousPeriodNodePath = 'previousPeriod.amount';
            const tableNodes = this.getNodesTableForEvaluating(previousPeriodNodePath, accNodes);
            const total = this.evaluateEquation(equation, tableNodes);
            return (0, fp_1.assoc)('previousPeriod', this.getTotalAmountMeta(total), node);
        };
        this.previousPeriodEquationNodeCompose = (accNodes, equation) => (node) => {
            return (0, function_1.flow)(this.assocPreviousPeriodTotalEquationNode(accNodes, equation), (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, this.assocPreviousPeriodTotalChangeNode), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, this.assocPreviousPeriodTotalPercentageNode), (0, fp_1.when)(this.isNodeHasHorizTotals, this.assocPreviousPeriodEquationHorizNode(accNodes, equation)))(node);
        };
        this.assocPerviousPeriodAccountHorizTotal = (node) => (totalNode) => {
            const accountIds = this.repository.getAccountsIdsIncludingChildren(node.id);
            const total = this.repository.PPPeriodsAccountsLedger.whereAccountsIds(accountIds)
                .whereFromDate(totalNode.previousPeriodFromDate.date)
                .whereToDate(totalNode.previousPeriodToDate.date)
                .getClosingBalance();
            return (0, fp_1.assoc)('previousPeriod', this.getAmountMeta(total), totalNode);
        };
        this.previousPeriodAccountHorizNodeCompose = (node) => (horizontalTotalNode, _index) => {
            return (0, function_1.flow)(this.assocPreviousPeriodHorizNodeFromToDates(this.query.displayColumnsBy), this.assocPerviousPeriodAccountHorizTotal(node), (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, this.assocPreviousPeriodChangeNode), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, this.assocPreviousPeriodPercentageNode))(horizontalTotalNode);
        };
        this.assocPreviousPeriodAccountHorizNodeCompose = (node) => {
            const horizontalTotals = A.mapWithIndex((index, totalNode) => this.previousPeriodAccountHorizNodeCompose(node)(totalNode, index))(node.horizontalTotals);
            return (0, fp_1.assoc)('horizontalTotals', horizontalTotals, node);
        };
        this.assocPreviousPeriodAggregateHorizTotal = (node, index) => (totalNode) => {
            const total = this.getPPHorizNodesTotalSumation(index, node);
            return (0, fp_1.assoc)('previousPeriod', this.getTotalAmountMeta(total), totalNode);
        };
        this.previousPeriodAggregateHorizNodeCompose = (node) => (horizontalTotalNode, index) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousPeriodActive, this.assocPreviousPeriodHorizNodeFromToDates(this.query.displayColumnsBy)), (0, fp_1.when)(this.query.isPreviousPeriodActive, this.assocPreviousPeriodAggregateHorizTotal(node, index)), (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, this.assocPreviousPeriodTotalChangeNode), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, this.assocPreviousPeriodTotalPercentageNode))(horizontalTotalNode);
        };
        this.assocPreviousPeriodAggregateHorizNode = (node) => {
            const horizontalTotals = A.mapWithIndex((index, totalNode) => this.previousPeriodAggregateHorizNodeCompose(node)(totalNode, index))(node.horizontalTotals);
            return (0, fp_1.assoc)('horizontalTotals', horizontalTotals, node);
        };
        this.assocPreviousPeriodEquationHorizTotal = (accNodes, equation, index) => (totalNode) => {
            const scopes = this.getNodesTableForEvaluating(`horizontalTotals[${index}].previousPeriod.amount`, accNodes);
            const total = this.evaluateEquation(equation, scopes);
            return (0, fp_1.assoc)('previousPeriod', this.getTotalAmountMeta(total), totalNode);
        };
        this.previousPeriodEquationHorizNodeCompose = (accNodes, equation) => (horizontalTotalNode, index) => {
            const assocHorizTotal = this.assocPreviousPeriodEquationHorizTotal(accNodes, equation, index);
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousPeriodActive, this.assocPreviousPeriodHorizNodeFromToDates(this.query.displayColumnsBy)), (0, fp_1.when)(this.query.isPreviousPeriodActive, assocHorizTotal), (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, this.assocPreviousPeriodTotalChangeNode), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, this.assocPreviousPeriodTotalPercentageNode))(horizontalTotalNode);
        };
        this.assocPreviousPeriodEquationHorizNode = (accNodes, equation) => (node) => {
            const horizontalTotals = A.mapWithIndex((index, totalNode) => this.previousPeriodEquationHorizNodeCompose(accNodes, equation)(totalNode, index))(node.horizontalTotals);
            return (0, fp_1.assoc)('horizontalTotals', horizontalTotals, node);
        };
    }
};
exports.ProfitLossSheetPreviousPeriod = ProfitLossSheetPreviousPeriod;
//# sourceMappingURL=ProfitLossSheetPreviousPeriod.js.map