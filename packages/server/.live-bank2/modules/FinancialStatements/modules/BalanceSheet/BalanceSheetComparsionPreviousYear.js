"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetComparsionPreviousYear = void 0;
const function_1 = require("fp-ts/function");
const A = require("fp-ts/Array");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const FinancialPreviousYear_1 = require("../../common/FinancialPreviousYear");
const BalanceSheetComparsionPreviousYear = (Base) => class BalanceSheetComparsionPreviousYear extends (0, function_1.flow)(FinancialPreviousYear_1.FinancialPreviousYear)(Base) {
    constructor() {
        super(...arguments);
        this.assocPreviousYearAccountNode = (node) => {
            const accountIds = this.repository.getAccountsIdsIncludingChildren(node.id);
            const closingBalance = this.repository.PYTotalAccountsLedger.whereAccountsIds(accountIds).getClosingBalance();
            return (0, fp_1.assoc)('previousYear', this.getAmountMeta(closingBalance), node);
        };
        this.previousYearAccountNodeComposer = (node) => {
            return (0, function_1.flow)(this.assocPreviousYearAccountNode, (0, fp_1.when)(this.query.isPreviousYearChangeActive, this.assocPreviousYearChangetNode), (0, fp_1.when)(this.query.isPreviousYearPercentageActive, this.assocPreviousYearPercentageNode), (0, fp_1.when)(this.isNodeHasHorizontalTotals, this.assocPreviousYearAccountHorizNodeComposer))(node);
        };
        this.assocPreviousYearAggregateNode = (node) => {
            const total = (0, lodash_1.sumBy)(node.children, 'previousYear.amount');
            return (0, fp_1.assoc)('previousYear', this.getTotalAmountMeta(total), node);
        };
        this.previousYearAggregateNodeComposer = (node) => {
            return (0, function_1.flow)(this.assocPreviousYearAggregateNode, (0, fp_1.when)(this.isNodeHasHorizontalTotals, this.assocPreviousYearAggregateHorizNode), (0, fp_1.when)(this.query.isPreviousYearChangeActive, this.assocPreviousYearTotalChangeNode), (0, fp_1.when)(this.query.isPreviousYearPercentageActive, this.assocPreviousYearTotalPercentageNode))(node);
        };
        this.assocPreviousYearAggregateHorizTotalNode = (node, index) => (totalNode) => {
            const total = this.getPYHorizNodesTotalSumation(index, node);
            return (0, fp_1.assoc)('previousYear', this.getTotalAmountMeta(total), totalNode);
        };
        this.previousYearAggregateHorizNodeComposer = (node) => (horiontalTotalNode, index) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousYearActive, this.assocPreviousYearHorizNodeFromToDates), (0, fp_1.when)(this.query.isPreviousYearActive, this.assocPreviousYearAggregateHorizTotalNode(node, index)), (0, fp_1.when)(this.query.isPreviousYearChangeActive, this.assocPreviousYearTotalChangeNode), (0, fp_1.when)(this.query.isPreviousYearPercentageActive, this.assocPreviousYearTotalPercentageNode))(horiontalTotalNode);
        };
        this.assocPreviousYearAggregateHorizNode = (node) => {
            const horizontalTotals = A.mapWithIndex((index, totalNode) => this.previousYearAggregateHorizNodeComposer(node)(totalNode, index))(node.horizontalTotals);
            return (0, fp_1.assoc)('horizontalTotals', horizontalTotals, node);
        };
        this.getAccountPYDatePeriodTotal = (accountId, fromDate, toDate) => {
            const accountIds = this.repository.getAccountsIdsIncludingChildren(accountId);
            const PYPeriodsTotal = this.repository.PYPeriodsAccountsLedger.whereAccountsIds(accountIds)
                .whereToDate(toDate)
                .getClosingBalance();
            const PYPeriodsOpeningTotal = this.repository.PYPeriodsOpeningAccountLedger.whereAccountsIds(accountIds).getClosingBalance();
            return PYPeriodsOpeningTotal + PYPeriodsTotal;
        };
        this.assocPreviousYearAccountHorizTotal = (node) => (totalNode) => {
            const total = this.getAccountPYDatePeriodTotal(node.id, totalNode.previousYearFromDate.date, totalNode.previousYearToDate.date);
            return (0, fp_1.assoc)('previousYear', this.getAmountMeta(total), totalNode);
        };
        this.previousYearAccountHorizNodeCompose = (node) => (horizontalTotalNode) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousYearActive, this.assocPreviousYearHorizNodeFromToDates), (0, fp_1.when)(this.query.isPreviousYearActive, this.assocPreviousYearAccountHorizTotal(node)), (0, fp_1.when)(this.query.isPreviousYearChangeActive, this.assocPreviousYearChangetNode), (0, fp_1.when)(this.query.isPreviousYearPercentageActive, this.assocPreviousYearPercentageNode))(horizontalTotalNode);
        };
        this.assocPreviousYearAccountHorizNodeComposer = (node) => {
            const horizontalTotals = A.map((totalNode) => this.previousYearAccountHorizNodeCompose(node)(totalNode))(node.horizontalTotals);
            return (0, fp_1.assoc)('horizontalTotals', horizontalTotals, node);
        };
        this.isNodeHasHorizontalTotals = (node) => !(0, lodash_1.isEmpty)(node.horizontalTotals);
    }
};
exports.BalanceSheetComparsionPreviousYear = BalanceSheetComparsionPreviousYear;
//# sourceMappingURL=BalanceSheetComparsionPreviousYear.js.map