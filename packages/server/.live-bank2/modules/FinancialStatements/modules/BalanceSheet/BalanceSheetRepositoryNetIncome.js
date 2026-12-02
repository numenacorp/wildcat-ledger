"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BalanceSheetRepositoryNetIncome = void 0;
const function_1 = require("fp-ts/function");
const FinancialDatePeriods_1 = require("../../common/FinancialDatePeriods");
const accounts_1 = require("../../../../constants/accounts");
const BalanceSheetRepositoryNetIncome = (Base) => class extends (0, function_1.flow)(FinancialDatePeriods_1.FinancialDatePeriods)(Base) {
    constructor() {
        super(...arguments);
        this.asyncInitializeNetIncome = async () => {
            await this.initAccounts();
            await this.initAccountsTotalLedger();
            this.initIncomeAccounts();
            this.initExpenseAccounts();
            this.initIncomeTotalLedger();
            this.initExpensesTotalLedger();
            if (this.query.isDatePeriodsColumnsType()) {
                this.initNetIncomeDatePeriods();
            }
            if (this.query.isPreviousYearActive()) {
                this.initNetIncomePreviousYear();
            }
            if (this.query.isPreviousPeriodActive()) {
                this.initNetIncomePreviousPeriod();
            }
            if (this.query.isPreviousYearActive() &&
                this.query.isDatePeriodsColumnsType()) {
                this.initNetIncomePeriodsPreviewYear();
            }
            if (this.query.isPreviousPeriodActive() &&
                this.query.isDatePeriodsColumnsType()) {
                this.initNetIncomePeriodsPreviousPeriod();
            }
        };
        this.initIncomeAccounts = () => {
            const incomeAccounts = this.accountsByParentType.get(accounts_1.ACCOUNT_PARENT_TYPE.INCOME);
            const incomeAccountsIds = incomeAccounts.map((a) => a.id);
            this.incomeAccounts = incomeAccounts;
            this.incomeAccountsIds = incomeAccountsIds;
        };
        this.initExpenseAccounts = () => {
            const expensesAccounts = this.accountsByParentType.get(accounts_1.ACCOUNT_PARENT_TYPE.EXPENSE);
            const expensesAccountsIds = expensesAccounts.map((a) => a.id);
            this.expenseAccounts = expensesAccounts;
            this.expenseAccountsIds = expensesAccountsIds;
        };
        this.initIncomeTotalLedger = () => {
            this.incomeLedger = this.totalAccountsLedger.whereAccountsIds(this.incomeAccountsIds);
        };
        this.initExpensesTotalLedger = () => {
            this.expensesLedger = this.totalAccountsLedger.whereAccountsIds(this.expenseAccountsIds);
        };
        this.initNetIncomeDatePeriods = () => {
            this.incomePeriodsAccountsLedger =
                this.periodsAccountsLedger.whereAccountsIds(this.incomeAccountsIds);
            this.incomePeriodsOpeningAccountsLedger =
                this.periodsOpeningAccountLedger.whereAccountsIds(this.incomeAccountsIds);
            this.expensesPeriodsAccountsLedger =
                this.periodsAccountsLedger.whereAccountsIds(this.expenseAccountsIds);
            this.expensesOpeningAccountLedger =
                this.periodsOpeningAccountLedger.whereAccountsIds(this.expenseAccountsIds);
        };
        this.initNetIncomePreviousPeriod = () => {
            this.incomePPAccountsLedger = this.PPTotalAccountsLedger.whereAccountsIds(this.incomeAccountsIds);
            this.expensePPAccountsLedger =
                this.PPTotalAccountsLedger.whereAccountsIds(this.expenseAccountsIds);
        };
        this.initNetIncomePeriodsPreviousPeriod = () => {
            this.incomePPPeriodsAccountsLedger =
                this.PPPeriodsAccountsLedger.whereAccountsIds(this.incomeAccountsIds);
            this.incomePPPeriodsOpeningAccountLedger =
                this.PPPeriodsOpeningAccountLedger.whereAccountsIds(this.incomeAccountsIds);
            this.expensePPPeriodsAccountsLedger =
                this.PPPeriodsAccountsLedger.whereAccountsIds(this.expenseAccountsIds);
            this.expensePPPeriodsOpeningAccountLedger =
                this.PPPeriodsOpeningAccountLedger.whereAccountsIds(this.expenseAccountsIds);
        };
        this.initNetIncomePreviousYear = () => {
            this.incomePYTotalAccountsLedger =
                this.PYTotalAccountsLedger.whereAccountsIds(this.incomeAccountsIds);
            this.expensePYTotalAccountsLedger =
                this.PYTotalAccountsLedger.whereAccountsIds(this.expenseAccountsIds);
        };
        this.initNetIncomePeriodsPreviewYear = () => {
            this.incomePYPeriodsAccountsLedger =
                this.PYPeriodsAccountsLedger.whereAccountsIds(this.incomeAccountsIds);
            this.incomePYPeriodsOpeningAccountLedger =
                this.PYPeriodsOpeningAccountLedger.whereAccountsIds(this.incomeAccountsIds);
            this.expensePYPeriodsAccountsLedger =
                this.PYPeriodsAccountsLedger.whereAccountsIds(this.expenseAccountsIds);
            this.expensePYPeriodsOpeningAccountLedger =
                this.PYPeriodsOpeningAccountLedger.whereAccountsIds(this.expenseAccountsIds);
        };
    }
};
exports.BalanceSheetRepositoryNetIncome = BalanceSheetRepositoryNetIncome;
//# sourceMappingURL=BalanceSheetRepositoryNetIncome.js.map