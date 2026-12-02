"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetNetIncomeDatePeriodsPP = void 0;
const function_1 = require("fp-ts/function");
const A = require("fp-ts/Array");
const fp_1 = require("../../../../common/fp");
const BalanceSheetComparsionPreviousPeriod_1 = require("./BalanceSheetComparsionPreviousPeriod");
const FinancialPreviousPeriod_1 = require("../../common/FinancialPreviousPeriod");
const FinancialHorizTotals_1 = require("../../common/FinancialHorizTotals");
const BalanceSheetNetIncomeDatePeriodsPP = (Base) => class extends (0, function_1.flow)(BalanceSheetComparsionPreviousPeriod_1.BalanceSheetComparsionPreviousPeriod, FinancialPreviousPeriod_1.FinancialPreviousPeriod, FinancialHorizTotals_1.FinancialHorizTotals)(Base) {
    constructor() {
        super(...arguments);
        this.getPPIncomeDatePeriodTotal = (toDate) => {
            const PYPeriodsTotal = this.repository.incomePPPeriodsAccountsLedger
                .whereToDate(toDate)
                .getClosingBalance();
            const PYPeriodsOpeningTotal = this.repository.incomePPPeriodsOpeningAccountLedger.getClosingBalance();
            return PYPeriodsOpeningTotal + PYPeriodsTotal;
        };
        this.getPPExpenseDatePeriodTotal = (toDate) => {
            const PYPeriodsTotal = this.repository.expensePPPeriodsAccountsLedger
                .whereToDate(toDate)
                .getClosingBalance();
            const PYPeriodsOpeningTotal = this.repository.expensePPPeriodsOpeningAccountLedger.getClosingBalance();
            return PYPeriodsOpeningTotal + PYPeriodsTotal;
        };
        this.getPPNetIncomeDatePeriodTotal = (toDate) => {
            const income = this.getPPIncomeDatePeriodTotal(toDate);
            const expense = this.getPPExpenseDatePeriodTotal(toDate);
            return income - expense;
        };
        this.assocPreviousPeriodNetIncomeHorizTotal = (_node) => (totalNode) => {
            const total = this.getPPNetIncomeDatePeriodTotal(totalNode.previousPeriodToDate.date);
            return (0, fp_1.assoc)('previousPeriod', this.getAmountMeta(total), totalNode);
        };
        this.previousPeriodNetIncomeHorizNodeComposer = (node) => (horiontalTotalNode) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousPeriodActive, this.assocPreviousPeriodHorizNodeFromToDates(this.query.displayColumnsBy)), (0, fp_1.when)(this.query.isPreviousPeriodActive, this.assocPreviousPeriodNetIncomeHorizTotal(node)), (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, this.assocPreviousPeriodTotalChangeNode), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, this.assocPreviousPeriodTotalPercentageNode))(horiontalTotalNode);
        };
        this.assocPreviousPeriodNetIncomeHorizNode = (node) => {
            const horizontalTotals = A.mapWithIndex((_index, totalNode) => this.previousPeriodNetIncomeHorizNodeComposer(node)(totalNode))(node.horizontalTotals);
            return (0, fp_1.assoc)('horizontalTotals', horizontalTotals, node);
        };
    }
};
exports.BalanceSheetNetIncomeDatePeriodsPP = BalanceSheetNetIncomeDatePeriodsPP;
//# sourceMappingURL=BalanceSheetNetIncomeDatePeriodsPP.js.map