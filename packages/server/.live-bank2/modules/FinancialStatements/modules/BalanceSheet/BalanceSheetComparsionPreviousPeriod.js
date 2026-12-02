"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetComparsionPreviousPeriod = void 0;
const function_1 = require("fp-ts/function");
const A = require("fp-ts/Array");
const lodash_1 = require("lodash");
const fp_1 = require("../../../../common/fp");
const FinancialPreviousPeriod_1 = require("../../common/FinancialPreviousPeriod");
const FinancialHorizTotals_1 = require("../../common/FinancialHorizTotals");
const BalanceSheetComparsionPreviousPeriod = (Base) => class BalanceSheetComparsionPreviousPeriod extends (0, function_1.flow)(FinancialHorizTotals_1.FinancialHorizTotals, FinancialPreviousPeriod_1.FinancialPreviousPeriod)(Base) {
    constructor() {
        super(...arguments);
        this.assocPreviousPeriodAccountNode = (node) => {
            const accountIds = this.repository.getAccountsIdsIncludingChildren(node.id);
            const total = this.repository.PPTotalAccountsLedger.whereAccountsIds(accountIds).getClosingBalance();
            return (0, fp_1.assoc)('previousPeriod', this.getAmountMeta(total), node);
        };
        this.previousPeriodAccountNodeComposer = (node) => {
            return (0, function_1.flow)(this.assocPreviousPeriodAccountNode, (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, this.assocPreviousPeriodChangeNode), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, this.assocPreviousPeriodPercentageNode), (0, fp_1.when)(this.isNodeHasHorizTotals, this.assocPreivousPeriodAccountHorizNodeComposer))(node);
        };
        this.assocPreviousPeriodAggregateNode = (node) => {
            const total = (0, lodash_1.sumBy)(node.children, 'previousPeriod.amount');
            return (0, fp_1.assoc)('previousPeriod', this.getTotalAmountMeta(total), node);
        };
        this.previousPeriodAggregateNodeComposer = (node) => {
            return (0, function_1.flow)(this.assocPreviousPeriodAggregateNode, (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, this.assocPreviousPeriodTotalChangeNode), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, this.assocPreviousPeriodTotalPercentageNode), (0, fp_1.when)(this.isNodeHasHorizTotals, this.assocPreviousPeriodAggregateHorizNode))(node);
        };
        this.getAccountPPDatePeriodTotal = (accountId, fromDate, toDate) => {
            const accountIds = this.repository.getAccountsIdsIncludingChildren(accountId);
            const PPPeriodsTotal = this.repository.PPPeriodsAccountsLedger.whereAccountsIds(accountIds)
                .whereToDate(toDate)
                .getClosingBalance();
            const PPPeriodsOpeningTotal = this.repository.PPPeriodsOpeningAccountLedger.whereAccountsIds(accountIds).getClosingBalance();
            return PPPeriodsOpeningTotal + PPPeriodsTotal;
        };
        this.assocPreviousPeriodAccountHorizTotal = (node) => (totalNode) => {
            const total = this.getAccountPPDatePeriodTotal(node.id, totalNode.previousPeriodFromDate.date, totalNode.previousPeriodToDate.date);
            return (0, fp_1.assoc)('previousPeriod', this.getAmountMeta(total), totalNode);
        };
        this.previousPeriodAccountHorizNodeCompose = (node) => (horizontalTotalNode) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousPeriodActive, this.assocPreviousPeriodHorizNodeFromToDates(this.query.displayColumnsBy)), (0, fp_1.when)(this.query.isPreviousPeriodActive, this.assocPreviousPeriodAccountHorizTotal(node)), (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, this.assocPreviousPeriodChangeNode), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, this.assocPreviousPeriodPercentageNode))(horizontalTotalNode);
        };
        this.assocPreivousPeriodAccountHorizNodeComposer = (node) => {
            const horizontalTotals = A.map((totalNode) => this.previousPeriodAccountHorizNodeCompose(node)(totalNode))(node.horizontalTotals);
            return (0, fp_1.assoc)('horizontalTotals', horizontalTotals, node);
        };
        this.assocPreviousPeriodAggregateHorizTotalNode = (node, index) => (totalNode) => {
            const total = this.getPPHorizNodesTotalSumation(index, node);
            return (0, fp_1.assoc)('previousPeriod', this.getTotalAmountMeta(total), totalNode);
        };
        this.previousPeriodAggregateHorizNodeComposer = (node) => (horiontalTotalNode, index) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousPeriodActive, this.assocPreviousPeriodHorizNodeFromToDates(this.query.displayColumnsBy)), (0, fp_1.when)(this.query.isPreviousPeriodActive, this.assocPreviousPeriodAggregateHorizTotalNode(node, index)), (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, this.assocPreviousPeriodTotalChangeNode), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, this.assocPreviousPeriodTotalPercentageNode))(horiontalTotalNode);
        };
        this.assocPreviousPeriodAggregateHorizNode = (node) => {
            const horizontalTotals = A.mapWithIndex((index, totalNode) => this.previousPeriodAggregateHorizNodeComposer(node)(totalNode, index))(node.horizontalTotals);
            return (0, fp_1.assoc)('horizontalTotals', horizontalTotals, node);
        };
    }
};
exports.BalanceSheetComparsionPreviousPeriod = BalanceSheetComparsionPreviousPeriod;
//# sourceMappingURL=BalanceSheetComparsionPreviousPeriod.js.map