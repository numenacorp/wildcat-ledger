"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillPaymentAccrualGL = void 0;
const moment = require("moment");
const lodash_1 = require("lodash");
const Account_1 = require("../../../interfaces/Account");
const Ledger_1 = require("../../Ledger/Ledger");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
class BillPaymentAccrualGL {
    constructor(billPayment) {
        this.billPayment = billPayment;
    }
    setAPAccountId(APAccountId) {
        this.APAccountId = APAccountId;
        return this;
    }
    setGainLossAccountId(gainLossAccountId) {
        this.gainLossAccountId = gainLossAccountId;
        return this;
    }
    setBaseCurrency(baseCurrency) {
        this.baseCurrency = baseCurrency;
        return this;
    }
    get paymentCommonEntry() {
        const formattedDate = moment(this.billPayment.paymentDate).format('YYYY-MM-DD');
        return {
            debit: 0,
            credit: 0,
            exchangeRate: this.billPayment.exchangeRate,
            currencyCode: this.billPayment.currencyCode,
            transactionId: this.billPayment.id,
            transactionType: 'BillPayment',
            transactionNumber: this.billPayment.paymentNumber,
            referenceNumber: this.billPayment.reference,
            date: formattedDate,
            createdAt: this.billPayment.createdAt,
            branchId: this.billPayment.branchId,
            basis: AccountingBasis_1.AccountingBasis.Accrual,
        };
    }
    get paymentExGainOrLoss() {
        return (0, lodash_1.sumBy)(this.billPayment.entries, (entry) => {
            const paymentLocalAmount = entry.paymentAmount * this.billPayment.exchangeRate;
            const invoicePayment = entry.paymentAmount * entry.bill.exchangeRate;
            return invoicePayment - paymentLocalAmount;
        });
    }
    get paymentExGainOrLossEntries() {
        const commonEntry = this.paymentCommonEntry;
        const totalExGainOrLoss = this.paymentExGainOrLoss;
        const absExGainOrLoss = Math.abs(totalExGainOrLoss);
        return totalExGainOrLoss
            ? [
                {
                    ...commonEntry,
                    currencyCode: this.baseCurrency,
                    exchangeRate: 1,
                    credit: totalExGainOrLoss > 0 ? absExGainOrLoss : 0,
                    debit: totalExGainOrLoss < 0 ? absExGainOrLoss : 0,
                    accountId: this.gainLossAccountId,
                    index: 2,
                    indexGroup: 20,
                    accountNormal: Account_1.AccountNormal.DEBIT,
                },
                {
                    ...commonEntry,
                    currencyCode: this.baseCurrency,
                    exchangeRate: 1,
                    debit: totalExGainOrLoss > 0 ? absExGainOrLoss : 0,
                    credit: totalExGainOrLoss < 0 ? absExGainOrLoss : 0,
                    accountId: this.APAccountId,
                    index: 3,
                    accountNormal: Account_1.AccountNormal.DEBIT,
                },
            ]
            : [];
    }
    get paymentGLEntry() {
        const commonEntry = this.paymentCommonEntry;
        return {
            ...commonEntry,
            credit: this.billPayment.localAmount,
            accountId: this.billPayment.paymentAccountId,
            accountNormal: Account_1.AccountNormal.DEBIT,
            index: 2,
        };
    }
    get paymentGLPayableEntry() {
        const commonEntry = this.paymentCommonEntry;
        return {
            ...commonEntry,
            exchangeRate: this.billPayment.exchangeRate,
            debit: this.billPayment.localAmount,
            contactId: this.billPayment.vendorId,
            accountId: this.APAccountId,
            accountNormal: Account_1.AccountNormal.CREDIT,
            index: 1,
        };
    }
    get paymentGLEntries() {
        const paymentEntry = this.paymentGLEntry;
        const payableEntry = this.paymentGLPayableEntry;
        const exGainLossEntries = this.paymentExGainOrLossEntries;
        return [paymentEntry, payableEntry, ...exGainLossEntries];
    }
    getBillPaymentLedger() {
        const entries = this.paymentGLEntries;
        return new Ledger_1.Ledger(entries);
    }
}
exports.BillPaymentAccrualGL = BillPaymentAccrualGL;
//# sourceMappingURL=BillPaymentAccrualGL.js.map