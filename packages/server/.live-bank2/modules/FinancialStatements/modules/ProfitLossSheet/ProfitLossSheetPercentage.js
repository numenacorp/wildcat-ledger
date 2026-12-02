"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfitLossSheetPercentage = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const ProfitLossSheet_types_1 = require("./ProfitLossSheet.types");
const FinancialHorizTotals_1 = require("../../common/FinancialHorizTotals");
const ProfitLossSheetPercentage = (Base) => class extends (0, function_1.flow)(FinancialHorizTotals_1.FinancialHorizTotals)(Base) {
    constructor() {
        super(...arguments);
        this.assocColumnPercentage = (propertyPath, parentNode) => (node) => {
            const percentage = this.getPercentageBasis(parentNode.total.amount, node.total.amount);
            return (0, fp_1.assoc)(propertyPath, this.getPercentageAmountMeta(percentage), node);
        };
        this.assocColumnTotalPercentage = (propertyPath, parentNode) => (node) => {
            const percentage = this.getPercentageBasis(parentNode.total.amount, node.total.amount);
            return (0, fp_1.assoc)(propertyPath, this.getPercentageTotalAmountMeta(percentage), node);
        };
        this.columnPercentageCompose = (nodes) => {
            const netIncomeNode = this.findNodeById(ProfitLossSheet_types_1.ProfitLossAggregateNodeId.NET_INCOME, nodes);
            return this.mapNodesDeep(nodes, this.columnPercentageMapper(netIncomeNode));
        };
        this.incomePercetageCompose = (nodes) => {
            const incomeNode = this.findNodeById(ProfitLossSheet_types_1.ProfitLossAggregateNodeId.INCOME, nodes);
            return this.mapNodesDeep(nodes, this.incomePercentageMapper(incomeNode));
        };
        this.rowPercentageCompose = (nodes) => {
            return this.mapNodesDeep(nodes, this.rowPercentageMap);
        };
        this.columnPercentageMapper = (netIncomeNode) => (node) => {
            const path = 'percentageColumn';
            return (0, function_1.flow)((0, fp_1.ifElse)(this.isNodeTotal, this.assocColumnTotalPercentage(path, netIncomeNode), this.assocColumnPercentage(path, netIncomeNode)), (0, fp_1.when)(this.isNodeHasHorizTotals, this.assocColumnPercentageHorizTotals(netIncomeNode)))(node);
        };
        this.rowPercentageMap = (node) => {
            const path = 'percentageRow';
            return (0, function_1.flow)((0, fp_1.ifElse)(this.isNodeTotal, this.assocColumnTotalPercentage(path, node), this.assocColumnPercentage(path, node)), (0, fp_1.when)(this.isNodeHasHorizTotals, this.assocRowPercentageHorizTotals))(node);
        };
        this.incomePercentageMapper = (incomeNode) => (node) => {
            const path = 'percentageIncome';
            return (0, function_1.flow)((0, fp_1.ifElse)(this.isNodeTotal, this.assocColumnTotalPercentage(path, incomeNode), this.assocColumnPercentage(path, incomeNode)), (0, fp_1.when)(this.isNodeHasHorizTotals, this.assocIncomePercentageHorizTotals(incomeNode)))(node);
        };
        this.expensePercentageMapper = (expenseNode) => (node) => {
            const path = 'percentageExpense';
            return (0, function_1.flow)((0, fp_1.ifElse)(this.isNodeTotal, this.assocColumnTotalPercentage(path, expenseNode), this.assocColumnPercentage(path, expenseNode)), (0, fp_1.when)(this.isNodeHasHorizTotals, this.assocExpensePercentageHorizTotals(expenseNode)))(node);
        };
        this.expensesPercentageCompose = (nodes) => {
            const expenseNode = this.findNodeById(ProfitLossSheet_types_1.ProfitLossAggregateNodeId.EXPENSES, nodes);
            return this.mapNodesDeep(nodes, this.expensePercentageMapper(expenseNode));
        };
        this.reportColumnsPerentageCompose = (nodes) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isRowPercentage, this.rowPercentageCompose), (0, fp_1.when)(this.query.isExpensesPercentage, this.expensesPercentageCompose), (0, fp_1.when)(this.query.isColumnPercentage, this.columnPercentageCompose), (0, fp_1.when)(this.query.isIncomePercentage, this.incomePercetageCompose))(nodes);
        };
        this.reportRowsPercentageCompose = (nodes) => {
            return nodes;
        };
        this.assocIncomePercentageHorizTotals = (incomeNode) => (node) => {
            const horTotalsWithIncomePerc = this.assocPercentageHorizTotals('percentageIncome', incomeNode, node);
            return (0, fp_1.assoc)('horizontalTotals', horTotalsWithIncomePerc, node);
        };
        this.assocExpensePercentageHorizTotals = (expenseNode) => (node) => {
            const horTotalsWithExpensePerc = this.assocPercentageHorizTotals('percentageExpense', expenseNode, node);
            return (0, fp_1.assoc)('horizontalTotals', horTotalsWithExpensePerc, node);
        };
        this.assocColumnPercentageHorizTotals = (netIncomeNode) => (node) => {
            const horTotalsWithExpensePerc = this.assocPercentageHorizTotals('percentageColumn', netIncomeNode, node);
            return (0, fp_1.assoc)('horizontalTotals', horTotalsWithExpensePerc, node);
        };
        this.assocRowPercentageHorizTotals = (node) => {
            const horTotalsWithExpensePerc = this.assocHorizontalPercentageTotals('percentageRow', node);
            return (0, fp_1.assoc)('horizontalTotals', horTotalsWithExpensePerc, node);
        };
    }
};
exports.ProfitLossSheetPercentage = ProfitLossSheetPercentage;
//# sourceMappingURL=ProfitLossSheetPercentage.js.map