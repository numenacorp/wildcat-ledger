"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfitLossSheetPreviousYear = void 0;
const function_1 = require("fp-ts/function");
const A = require("fp-ts/Array");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const FinancialPreviousYear_1 = require("../../common/FinancialPreviousYear");
const ProfitLossSheetPreviousYear = (Base) => class extends (0, function_1.flow)(FinancialPreviousYear_1.FinancialPreviousYear)(Base) {
    constructor() {
        super(...arguments);
        this.assocPreviousYearTotalAccountNode = (accountNode) => {
            const accountIds = this.repository.getAccountsIdsIncludingChildren(accountNode.id);
            const total = this.repository.PYTotalAccountsLedger.whereAccountsIds(accountIds).getClosingBalance();
            return (0, fp_1.assoc)('previousYear', this.getAmountMeta(total), accountNode);
        };
        this.previousYearAccountNodeCompose = (accountNode) => {
            return (0, function_1.flow)(this.assocPreviousYearTotalAccountNode, (0, fp_1.when)(this.query.isPreviousYearChangeActive, this.assocPreviousYearChangetNode), (0, fp_1.when)(this.query.isPreviousYearPercentageActive, this.assocPreviousYearPercentageNode), (0, fp_1.when)(this.isNodeHasHorizTotals, this.assocPreviousYearAccountHorizNodeCompose))(accountNode);
        };
        this.assocPreviousYearTotalAggregateNode = (node) => {
            const total = (0, lodash_1.sumBy)(node.children, 'previousYear.amount');
            return (0, fp_1.assoc)('previousYear', this.getTotalAmountMeta(total), node);
        };
        this.previousYearAggregateNodeCompose = (accountNode) => {
            return (0, function_1.flow)(this.assocPreviousYearTotalAggregateNode, (0, fp_1.when)(this.query.isPreviousYearChangeActive, this.assocPreviousYearTotalChangeNode), (0, fp_1.when)(this.query.isPreviousYearPercentageActive, this.assocPreviousYearTotalPercentageNode), (0, fp_1.when)(this.isNodeHasHorizTotals, this.assocPreviousYearAggregateHorizNode))(accountNode);
        };
        this.assocPreviousYearTotalEquationNode = (accNodes, equation) => (node) => {
            const previousPeriodNodePath = 'previousYear.amount';
            const tableNodes = this.getNodesTableForEvaluating(previousPeriodNodePath, accNodes);
            const total = this.evaluateEquation(equation, tableNodes);
            return (0, fp_1.assoc)('previousYear', this.getTotalAmountMeta(total), node);
        };
        this.previousYearEquationNodeCompose = (accNodes, equation) => (node) => {
            return (0, function_1.flow)(this.assocPreviousYearTotalEquationNode(accNodes, equation), (0, fp_1.when)(this.query.isPreviousYearChangeActive, this.assocPreviousYearTotalChangeNode), (0, fp_1.when)(this.query.isPreviousYearPercentageActive, this.assocPreviousYearTotalPercentageNode), (0, fp_1.when)(this.isNodeHasHorizTotals, this.assocPreviousYearEquationHorizNode(accNodes, equation)))(node);
        };
        this.assocPreviousYearAccountHorizTotal = (node) => (totalNode) => {
            const accountIds = this.repository.getAccountsIdsIncludingChildren(node.id);
            const total = this.repository.PYPeriodsAccountsLedger.whereAccountsIds(accountIds)
                .whereFromDate(totalNode.previousYearFromDate.date)
                .whereToDate(totalNode.previousYearToDate.date)
                .getClosingBalance();
            return (0, fp_1.assoc)('previousYear', this.getAmountMeta(total), totalNode);
        };
        this.previousYearAccountHorizNodeCompose = (node) => (horizontalTotalNode) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousYearActive, this.assocPreviousYearHorizNodeFromToDates), (0, fp_1.when)(this.query.isPreviousYearActive, this.assocPreviousYearAccountHorizTotal(node)), (0, fp_1.when)(this.query.isPreviousYearChangeActive, this.assocPreviousYearChangetNode), (0, fp_1.when)(this.query.isPreviousYearPercentageActive, this.assocPreviousYearPercentageNode))(horizontalTotalNode);
        };
        this.assocPreviousYearAccountHorizNodeCompose = (node) => {
            const horizontalTotals = A.map((totalNode) => this.previousYearAccountHorizNodeCompose(node)(totalNode))(node.horizontalTotals);
            return (0, fp_1.assoc)('horizontalTotals', horizontalTotals, node);
        };
        this.assocPreviousYearAggregateHorizTotal = (node, index) => (totalNode) => {
            const total = this.getPYHorizNodesTotalSumation(index, node);
            return (0, fp_1.assoc)('previousYear', this.getTotalAmountMeta(total), totalNode);
        };
        this.previousYearAggregateHorizNodeCompose = (node) => (horizontalTotalNode, index) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousYearActive, this.assocPreviousYearAggregateHorizTotal(node, index)), (0, fp_1.when)(this.query.isPreviousYearChangeActive, this.assocPreviousYearTotalChangeNode), (0, fp_1.when)(this.query.isPreviousYearPercentageActive, this.assocPreviousYearTotalPercentageNode))(horizontalTotalNode);
        };
        this.assocPreviousYearAggregateHorizNode = (node) => {
            const horizontalTotals = A.mapWithIndex((index, totalNode) => this.previousYearAggregateHorizNodeCompose(node)(totalNode, index))(node.horizontalTotals);
            return (0, fp_1.assoc)('horizontalTotals', horizontalTotals, node);
        };
        this.assocPreviousYearEquationHorizTotal = (accNodes, equation, index) => (totalNode) => {
            const scopes = this.getNodesTableForEvaluating(`horizontalTotals[${index}].previousYear.amount`, accNodes);
            const total = this.evaluateEquation(equation, scopes);
            return (0, fp_1.assoc)('previousYear', this.getTotalAmountMeta(total), totalNode);
        };
        this.previousYearEquationHorizNodeCompose = (accNodes, equation) => (horizontalTotalNode, index) => {
            const assocHorizTotal = this.assocPreviousYearEquationHorizTotal(accNodes, equation, index);
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousYearActive, assocHorizTotal), (0, fp_1.when)(this.query.isPreviousYearChangeActive, this.assocPreviousYearTotalChangeNode), (0, fp_1.when)(this.query.isPreviousYearPercentageActive, this.assocPreviousYearTotalPercentageNode))(horizontalTotalNode);
        };
        this.assocPreviousYearEquationHorizNode = (accNodes, equation) => (node) => {
            const horizontalTotals = A.mapWithIndex((index, totalNode) => this.previousYearEquationHorizNodeCompose(accNodes, equation)(totalNode, index))(node.horizontalTotals);
            return (0, fp_1.assoc)('horizontalTotals', horizontalTotals, node);
        };
    }
};
exports.ProfitLossSheetPreviousYear = ProfitLossSheetPreviousYear;
//# sourceMappingURL=ProfitLossSheetPreviousYear.js.map