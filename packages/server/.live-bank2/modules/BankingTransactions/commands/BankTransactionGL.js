"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankTransactionGL = void 0;
const utils_1 = require("../utils");
const Ledger_1 = require("../../Ledger/Ledger");
class BankTransactionGL {
    constructor(bankTransactionModel) {
        this.bankTransactionModel = bankTransactionModel;
    }
    get commonEntry() {
        const { entries: _entries, ..._transaction } = this.bankTransactionModel;
        return {
            date: this.bankTransactionModel.date,
            currencyCode: this.bankTransactionModel.currencyCode,
            exchangeRate: this.bankTransactionModel.exchangeRate,
            transactionType: 'CashflowTransaction',
            transactionId: this.bankTransactionModel.id,
            transactionNumber: this.bankTransactionModel.transactionNumber,
            transactionSubType: (0, utils_1.transformCashflowTransactionType)(this.bankTransactionModel.transactionType),
            referenceNumber: this.bankTransactionModel.referenceNo,
            note: this.bankTransactionModel.description,
            branchId: this.bankTransactionModel.branchId,
            userId: this.bankTransactionModel.userId,
        };
    }
    get cashflowDebitGLEntry() {
        const commonEntry = this.commonEntry;
        return {
            ...commonEntry,
            accountId: this.bankTransactionModel.cashflowAccountId,
            credit: this.bankTransactionModel.isCashCredit
                ? this.bankTransactionModel.localAmount
                : 0,
            debit: this.bankTransactionModel.isCashDebit
                ? this.bankTransactionModel.localAmount
                : 0,
            accountNormal: this.bankTransactionModel?.cashflowAccount?.accountNormal,
            index: 1,
        };
    }
    get cashflowCreditGLEntry() {
        return {
            ...this.commonEntry,
            credit: this.bankTransactionModel.isCashDebit
                ? this.bankTransactionModel.localAmount
                : 0,
            debit: this.bankTransactionModel.isCashCredit
                ? this.bankTransactionModel.localAmount
                : 0,
            accountId: this.bankTransactionModel.creditAccountId,
            accountNormal: this.bankTransactionModel.creditAccount.accountNormal,
            index: 2,
        };
    }
    getJournalEntries() {
        const debitEntry = this.cashflowDebitGLEntry;
        const creditEntry = this.cashflowCreditGLEntry;
        return [debitEntry, creditEntry];
    }
    getCashflowLedger() {
        const entries = this.getJournalEntries();
        return new Ledger_1.Ledger(entries);
    }
}
exports.BankTransactionGL = BankTransactionGL;
//# sourceMappingURL=BankTransactionGL.js.map