"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetNetIncomePY = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const BalanceSheetComparsionPreviousYear_1 = require("./BalanceSheetComparsionPreviousYear");
const BalanceSheetComparsionPreviousPeriod_1 = require("./BalanceSheetComparsionPreviousPeriod");
const FinancialPreviousPeriod_1 = require("../../common/FinancialPreviousPeriod");
const FinancialHorizTotals_1 = require("../../common/FinancialHorizTotals");
const BalanceSheetNetIncomeDatePeriodsPY_1 = require("./BalanceSheetNetIncomeDatePeriodsPY");
const BalanceSheetNetIncomePY = (Base) => class extends (0, function_1.flow)(BalanceSheetNetIncomeDatePeriodsPY_1.BalanceSheetNetIncomeDatePeriodsPY, BalanceSheetComparsionPreviousYear_1.BalanceSheetComparsionPreviousYear, BalanceSheetComparsionPreviousPeriod_1.BalanceSheetComparsionPreviousPeriod, FinancialPreviousPeriod_1.FinancialPreviousPeriod, FinancialHorizTotals_1.FinancialHorizTotals)(Base) {
    constructor() {
        super(...arguments);
        this.getPreviousYearNetIncome = () => {
            const income = this.repository.incomePYTotalAccountsLedger.getClosingBalance();
            const expense = this.repository.expensePYTotalAccountsLedger.getClosingBalance();
            return income - expense;
        };
        this.assocPreviousYearNetIncomeNode = (node) => {
            const total = this.getPreviousYearNetIncome();
            return (0, fp_1.assoc)('previousYear', this.getTotalAmountMeta(total), node);
        };
        this.previousYearNetIncomeNodeCompose = (node) => {
            return (0, function_1.flow)(this.assocPreviousYearNetIncomeNode, (0, fp_1.when)(this.isNodeHasHorizontalTotals, this.assocPreviousYearNetIncomeHorizNode), (0, fp_1.when)(this.query.isPreviousYearChangeActive, this.assocPreviousYearTotalChangeNode), (0, fp_1.when)(this.query.isPreviousYearPercentageActive, this.assocPreviousYearTotalPercentageNode))(node);
        };
    }
};
exports.BalanceSheetNetIncomePY = BalanceSheetNetIncomePY;
//# sourceMappingURL=BalanceSheetNetIncomePY.js.map