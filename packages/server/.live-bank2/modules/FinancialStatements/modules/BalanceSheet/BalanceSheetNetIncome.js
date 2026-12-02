"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetNetIncome = void 0;
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const BalanceSheet_types_1 = require("./BalanceSheet.types");
const BalanceSheetComparsionPreviousYear_1 = require("./BalanceSheetComparsionPreviousYear");
const BalanceSheetComparsionPreviousPeriod_1 = require("./BalanceSheetComparsionPreviousPeriod");
const FinancialPreviousPeriod_1 = require("../../common/FinancialPreviousPeriod");
const FinancialHorizTotals_1 = require("../../common/FinancialHorizTotals");
const BalanceSheetNetIncomePP_1 = require("./BalanceSheetNetIncomePP");
const BalanceSheetNetIncomePY_1 = require("./BalanceSheetNetIncomePY");
const BalanceSheetNetIncome = (Base) => class extends (0, function_1.flow)(BalanceSheetNetIncomePP_1.BalanceSheetNetIncomePP, BalanceSheetNetIncomePY_1.BalanceSheetNetIncomePY, BalanceSheetComparsionPreviousYear_1.BalanceSheetComparsionPreviousYear, BalanceSheetComparsionPreviousPeriod_1.BalanceSheetComparsionPreviousPeriod, FinancialPreviousPeriod_1.FinancialPreviousPeriod, FinancialHorizTotals_1.FinancialHorizTotals)(Base) {
    constructor() {
        super(...arguments);
        this.getIncomeTotal = () => {
            const closeingBalance = this.repository.incomeLedger.getClosingBalance();
            return closeingBalance;
        };
        this.getExpensesTotal = () => {
            const closingBalance = this.repository.expensesLedger.getClosingBalance();
            return closingBalance;
        };
        this.getNetIncomeTotal = () => {
            const income = this.getIncomeTotal();
            const expenses = this.getExpensesTotal();
            return income - expenses;
        };
        this.schemaNetIncomeNodeMapper = (node) => {
            const total = this.getNetIncomeTotal();
            return {
                id: node.id,
                name: this.i18n.t(node.name),
                nodeType: BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.NET_INCOME,
                total: this.getTotalAmountMeta(total),
            };
        };
        this.schemaNetIncomeNodeCompose = (node) => {
            return (0, function_1.flow)(this.schemaNetIncomeNodeMapper, (0, fp_1.when)(this.query.isDatePeriodsColumnsType, this.assocNetIncomeDatePeriodsNode), (0, fp_1.when)(this.query.isPreviousPeriodActive, this.previousPeriodNetIncomeNodeCompose), (0, fp_1.when)(this.query.isPreviousYearActive, this.previousYearNetIncomeNodeCompose))(node);
        };
        this.getIncomeDatePeriodTotal = (toDate) => {
            const periodTotalBetween = this.repository.incomePeriodsAccountsLedger
                .whereToDate(toDate)
                .getClosingBalance();
            const periodOpening = this.repository.incomePeriodsOpeningAccountsLedger.getClosingBalance();
            return periodOpening + periodTotalBetween;
        };
        this.getExpensesDatePeriodTotal = (toDate) => {
            const periodTotalBetween = this.repository.expensesPeriodsAccountsLedger
                .whereToDate(toDate)
                .getClosingBalance();
            const periodOpening = this.repository.expensesOpeningAccountLedger.getClosingBalance();
            return periodOpening + periodTotalBetween;
        };
        this.getNetIncomeDatePeriodTotal = (toDate) => {
            const income = this.getIncomeDatePeriodTotal(toDate);
            const expense = this.getExpensesDatePeriodTotal(toDate);
            return income - expense;
        };
        this.getNetIncomeDatePeriodNode = (node, fromDate, toDate) => {
            const periodTotal = this.getNetIncomeDatePeriodTotal(toDate);
            return this.getDatePeriodTotalMeta(periodTotal, fromDate, toDate);
        };
        this.getNetIncomeDatePeriodsNode = (node) => {
            return this.getReportNodeDatePeriods(node, this.getNetIncomeDatePeriodNode);
        };
        this.assocNetIncomeDatePeriodsNode = (node) => {
            const datePeriods = this.getNetIncomeDatePeriodsNode(node);
            return (0, fp_1.assoc)('horizontalTotals', datePeriods, node);
        };
        this.reportNetIncomeNodeSchemaParser = (schemaNode) => {
            return (0, function_1.flow)((0, fp_1.when)(this.isSchemaNodeType(BalanceSheet_types_1.BALANCE_SHEET_SCHEMA_NODE_TYPE.NET_INCOME), this.schemaNetIncomeNodeCompose))(schemaNode);
        };
        this.netIncomeSchemaParser = (nodes) => {
            return this.mapNodesDeep(nodes, this.reportNetIncomeNodeSchemaParser);
        };
    }
};
exports.BalanceSheetNetIncome = BalanceSheetNetIncome;
//# sourceMappingURL=BalanceSheetNetIncome.js.map