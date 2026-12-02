"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetNetIncomeDatePeriodsPY = void 0;
const function_1 = require("fp-ts/function");
const A = require("fp-ts/Array");
const fp_1 = require("../../../../common/fp");
const BalanceSheetComparsionPreviousYear_1 = require("./BalanceSheetComparsionPreviousYear");
const FinancialPreviousPeriod_1 = require("../../common/FinancialPreviousPeriod");
const FinancialHorizTotals_1 = require("../../common/FinancialHorizTotals");
const BalanceSheetNetIncomeDatePeriodsPY = (Base) => class extends (0, function_1.flow)(BalanceSheetComparsionPreviousYear_1.BalanceSheetComparsionPreviousYear, FinancialPreviousPeriod_1.FinancialPreviousPeriod, FinancialHorizTotals_1.FinancialHorizTotals)(Base) {
    constructor() {
        super(...arguments);
        this.getPYIncomeDatePeriodTotal = (toDate) => {
            const PYPeriodsTotal = this.repository.incomePYPeriodsAccountsLedger
                .whereToDate(toDate)
                .getClosingBalance();
            const PYPeriodsOpeningTotal = this.repository.incomePYPeriodsOpeningAccountLedger.getClosingBalance();
            return PYPeriodsOpeningTotal + PYPeriodsTotal;
        };
        this.getPYExpenseDatePeriodTotal = (toDate) => {
            const PYPeriodsTotal = this.repository.expensePYPeriodsAccountsLedger
                .whereToDate(toDate)
                .getClosingBalance();
            const PYPeriodsOpeningTotal = this.repository.expensePYPeriodsOpeningAccountLedger.getClosingBalance();
            return PYPeriodsOpeningTotal + PYPeriodsTotal;
        };
        this.getPYNetIncomeDatePeriodTotal = (toDate) => {
            const income = this.getPYIncomeDatePeriodTotal(toDate);
            const expense = this.getPYExpenseDatePeriodTotal(toDate);
            return income - expense;
        };
        this.assocPreviousYearNetIncomeHorizTotal = (_node) => (totalNode) => {
            const total = this.getPYNetIncomeDatePeriodTotal(totalNode.previousYearToDate.date);
            return (0, fp_1.assoc)('previousYear', this.getAmountMeta(total), totalNode);
        };
        this.previousYearNetIncomeHorizNodeComposer = (node) => (horiontalTotalNode) => {
            return (0, function_1.flow)((0, fp_1.when)(this.query.isPreviousYearActive, this.assocPreviousYearHorizNodeFromToDates), (0, fp_1.when)(this.query.isPreviousYearActive, this.assocPreviousYearNetIncomeHorizTotal(node)), (0, fp_1.when)(this.query.isPreviousYearChangeActive, this.assocPreviousYearTotalChangeNode), (0, fp_1.when)(this.query.isPreviousYearPercentageActive, this.assocPreviousYearTotalPercentageNode))(horiontalTotalNode);
        };
        this.assocPreviousYearNetIncomeHorizNode = (node) => {
            const horizontalTotals = A.mapWithIndex((_index, totalNode) => this.previousYearNetIncomeHorizNodeComposer(node)(totalNode))(node.horizontalTotals);
            return (0, fp_1.assoc)('horizontalTotals', horizontalTotals, node);
        };
    }
};
exports.BalanceSheetNetIncomeDatePeriodsPY = BalanceSheetNetIncomeDatePeriodsPY;
//# sourceMappingURL=BalanceSheetNetIncomeDatePeriodsPY.js.map