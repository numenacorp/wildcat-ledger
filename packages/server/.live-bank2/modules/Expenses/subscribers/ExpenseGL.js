"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpenseGL = void 0;
const R = require("ramda");
const Accounts_types_1 = require("../../Accounts/Accounts.types");
const Ledger_1 = require("../../Ledger/Ledger");
class ExpenseGL {
    constructor(expense) {
        this.getExpenseGLCommonEntry = () => {
            return {
                currencyCode: this.expense.currencyCode,
                exchangeRate: this.expense.exchangeRate,
                transactionType: 'Expense',
                transactionId: this.expense.id,
                date: this.expense.paymentDate,
                userId: this.expense.userId,
                debit: 0,
                credit: 0,
                branchId: this.expense.branchId,
            };
        };
        this.getExpenseGLPaymentEntry = () => {
            const commonEntry = this.getExpenseGLCommonEntry();
            return {
                ...commonEntry,
                credit: this.expense.localAmount,
                accountId: this.expense.paymentAccountId,
                accountNormal: this.expense?.paymentAccount?.accountNormal === 'debit'
                    ? Accounts_types_1.AccountNormal.DEBIT
                    : Accounts_types_1.AccountNormal.CREDIT,
                index: 1,
            };
        };
        this.getExpenseGLCategoryEntry = R.curry((category, index) => {
            const commonEntry = this.getExpenseGLCommonEntry();
            const localAmount = category.amount * this.expense.exchangeRate;
            return {
                ...commonEntry,
                accountId: category.expenseAccountId,
                accountNormal: Accounts_types_1.AccountNormal.DEBIT,
                debit: localAmount,
                note: category.description,
                index: index + 2,
                projectId: category.projectId,
            };
        });
        this.getExpenseGLEntries = () => {
            const getCategoryEntry = this.getExpenseGLCategoryEntry();
            const paymentEntry = this.getExpenseGLPaymentEntry();
            const categoryEntries = this.expense.categories.map((category, index) => getCategoryEntry(category, index));
            return [paymentEntry, ...categoryEntries];
        };
        this.getExpenseLedger = () => {
            const entries = this.getExpenseGLEntries();
            return new Ledger_1.Ledger(entries);
        };
        this.expense = expense;
    }
}
exports.ExpenseGL = ExpenseGL;
//# sourceMappingURL=ExpenseGL.js.map