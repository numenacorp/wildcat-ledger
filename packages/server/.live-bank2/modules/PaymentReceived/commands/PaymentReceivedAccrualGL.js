"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentReceivedAccrualGL = void 0;
const lodash_1 = require("lodash");
const Account_1 = require("../../../interfaces/Account");
const Ledger_1 = require("../../Ledger/Ledger");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
class PaymentReceivedAccrualGL {
    constructor(paymentReceived) {
        this.paymentExGainOrLoss = () => {
            return (0, lodash_1.sumBy)(this.paymentReceived.entries, (entry) => {
                const paymentLocalAmount = entry.paymentAmount * this.paymentReceived.exchangeRate;
                const invoicePayment = entry.paymentAmount * entry.invoice.exchangeRate;
                return paymentLocalAmount - invoicePayment;
            });
        };
        this.getLedger = () => {
            return new Ledger_1.Ledger(this.GLEntries());
        };
        this.paymentReceived = paymentReceived;
    }
    setARAccountId(ARAccountId) {
        this.ARAccountId = ARAccountId;
        return this;
    }
    setExchangeGainOrLossAccountId(exchangeGainOrLossAccountId) {
        this.exchangeGainOrLossAccountId = exchangeGainOrLossAccountId;
        return this;
    }
    setBaseCurrencyCode(baseCurrencyCode) {
        this.baseCurrencyCode = baseCurrencyCode;
        return this;
    }
    get paymentReceiveCommonEntry() {
        return {
            debit: 0,
            credit: 0,
            currencyCode: this.paymentReceived.currencyCode,
            exchangeRate: this.paymentReceived.exchangeRate,
            transactionId: this.paymentReceived.id,
            transactionType: 'PaymentReceive',
            transactionNumber: this.paymentReceived.paymentReceiveNo,
            referenceNumber: this.paymentReceived.referenceNo,
            date: this.paymentReceived.paymentDate,
            userId: this.paymentReceived.userId,
            createdAt: this.paymentReceived.createdAt,
            branchId: this.paymentReceived.branchId,
            basis: AccountingBasis_1.AccountingBasis.Accrual,
        };
    }
    get paymentExchangeGainLossEntry() {
        const commonJournal = this.paymentReceiveCommonEntry;
        const gainOrLoss = this.paymentExGainOrLoss();
        const absGainOrLoss = Math.abs(gainOrLoss);
        return gainOrLoss
            ? [
                {
                    ...commonJournal,
                    currencyCode: this.baseCurrencyCode,
                    exchangeRate: 1,
                    debit: gainOrLoss > 0 ? absGainOrLoss : 0,
                    credit: gainOrLoss < 0 ? absGainOrLoss : 0,
                    accountId: this.ARAccountId,
                    contactId: this.paymentReceived.customerId,
                    index: 3,
                    accountNormal: Account_1.AccountNormal.CREDIT,
                },
                {
                    ...commonJournal,
                    currencyCode: this.baseCurrencyCode,
                    exchangeRate: 1,
                    credit: gainOrLoss > 0 ? absGainOrLoss : 0,
                    debit: gainOrLoss < 0 ? absGainOrLoss : 0,
                    accountId: this.exchangeGainOrLossAccountId,
                    index: 3,
                    accountNormal: Account_1.AccountNormal.DEBIT,
                },
            ]
            : [];
    }
    get paymentDepositGLEntry() {
        const commonJournal = this.paymentReceiveCommonEntry;
        return {
            ...commonJournal,
            debit: this.paymentReceived.localAmount,
            accountId: this.paymentReceived.depositAccountId,
            index: 2,
            accountNormal: Account_1.AccountNormal.DEBIT,
        };
    }
    get paymentReceivableEntry() {
        const commonJournal = this.paymentReceiveCommonEntry;
        return {
            ...commonJournal,
            credit: this.paymentReceived.localAmount,
            contactId: this.paymentReceived.customerId,
            accountId: this.ARAccountId,
            index: 1,
            accountNormal: Account_1.AccountNormal.DEBIT,
        };
    }
    GLEntries() {
        const paymentDepositEntry = this.paymentDepositGLEntry;
        const receivableEntry = this.paymentReceivableEntry;
        const gainLossEntries = this.paymentExchangeGainLossEntry;
        return [paymentDepositEntry, receivableEntry, ...gainLossEntries];
    }
}
exports.PaymentReceivedAccrualGL = PaymentReceivedAccrualGL;
//# sourceMappingURL=PaymentReceivedAccrualGL.js.map