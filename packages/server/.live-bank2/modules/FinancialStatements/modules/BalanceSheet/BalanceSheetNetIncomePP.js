"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetNetIncomePP = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const BalanceSheetComparsionPreviousPeriod_1 = require("./BalanceSheetComparsionPreviousPeriod");
const FinancialPreviousPeriod_1 = require("../../common/FinancialPreviousPeriod");
const FinancialHorizTotals_1 = require("../../common/FinancialHorizTotals");
const BalanceSheetNetIncomeDatePeriodsPP_1 = require("./BalanceSheetNetIncomeDatePeriodsPP");
const BalanceSheetNetIncomePP = (Base) => class extends (0, function_1.flow)(BalanceSheetNetIncomeDatePeriodsPP_1.BalanceSheetNetIncomeDatePeriodsPP, BalanceSheetComparsionPreviousPeriod_1.BalanceSheetComparsionPreviousPeriod, FinancialPreviousPeriod_1.FinancialPreviousPeriod, FinancialHorizTotals_1.FinancialHorizTotals)(Base) {
    constructor() {
        super(...arguments);
        this.getPreviousPeriodNetIncome = () => {
            const income = this.repository.incomePPAccountsLedger.getClosingBalance();
            const expense = this.repository.expensePPAccountsLedger.getClosingBalance();
            return income - expense;
        };
        this.assocPreviousPeriodNetIncomeNode = (node) => {
            const total = this.getPreviousPeriodNetIncome();
            return (0, fp_1.assoc)('previousPeriod', this.getAmountMeta(total), node);
        };
        this.previousPeriodNetIncomeNodeCompose = (node) => {
            return (0, function_1.flow)(this.assocPreviousPeriodNetIncomeNode, (0, fp_1.when)(this.query.isPreviousPeriodChangeActive, this.assocPreviousPeriodChangeNode), (0, fp_1.when)(this.query.isPreviousPeriodPercentageActive, this.assocPreviousPeriodPercentageNode), (0, fp_1.when)(this.isNodeHasHorizTotals, this.assocPreviousPeriodNetIncomeHorizNode))(node);
        };
    }
};
exports.BalanceSheetNetIncomePP = BalanceSheetNetIncomePP;
//# sourceMappingURL=BalanceSheetNetIncomePP.js.map