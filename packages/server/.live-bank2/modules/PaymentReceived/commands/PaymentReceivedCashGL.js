"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentReceivedCashGL = void 0;
const lodash_1 = require("lodash");
const Ledger_1 = require("../../Ledger/Ledger");
const Account_1 = require("../../../interfaces/Account");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
class PaymentReceivedCashGL {
    constructor(paymentReceived) {
        this.getPaymentEntryLocalAmount = (entry) => {
            return (entry.paymentAmount * (0, lodash_1.defaultTo)(this.paymentReceived.exchangeRate, 1));
        };
        this.getPaymentEntryRatio = (entry) => {
            const invoiceTotalLocal = (0, lodash_1.defaultTo)(entry.invoice?.totalLocal, 0);
            const paidLocalAmount = this.getPaymentEntryLocalAmount(entry);
            if (invoiceTotalLocal <= 0) {
                return 0;
            }
            return paidLocalAmount / invoiceTotalLocal;
        };
        this.getPaymentEntryDepositEntry = (entry) => {
            return {
                ...this.cashEntriesCommonEntry,
                debit: this.getPaymentEntryLocalAmount(entry),
                accountId: this.paymentReceived.depositAccountId,
                index: 1,
                accountNormal: Account_1.AccountNormal.DEBIT,
            };
        };
        this.getPaymentEntryIncomeEntries = (invoice, ratio) => {
            const invoiceEntries = invoice.entries || [];
            return invoiceEntries.map((item, index) => ({
                ...this.cashEntriesCommonEntry,
                credit: item.totalExcludingTax * invoice.exchangeRate * ratio,
                accountId: item.sellAccountId,
                note: item.description,
                index: index + 2,
                itemId: item.itemId,
                accountNormal: Account_1.AccountNormal.CREDIT,
                taxRateId: item.taxRateId,
                taxRate: item.taxRate,
            }));
        };
        this.getPaymentEntryTaxEntries = (invoice, ratio) => {
            const invoiceEntries = invoice.entries || [];
            return invoiceEntries
                .filter((item) => item.taxAmount > 0)
                .map((item, index) => ({
                ...this.cashEntriesCommonEntry,
                credit: item.taxAmount * invoice.exchangeRate * ratio,
                accountId: this.taxPayableAccountId,
                index: invoiceEntries.length + index + 2,
                accountNormal: Account_1.AccountNormal.CREDIT,
                taxRateId: item.taxRateId,
                taxRate: item.taxRate,
            }));
        };
        this.getPaymentEntryDiscountEntry = (invoice, ratio) => {
            return invoice.discountAmountLocal
                ? [
                    {
                        ...this.cashEntriesCommonEntry,
                        debit: invoice.discountAmountLocal * ratio,
                        accountId: this.discountAccountId,
                        accountNormal: Account_1.AccountNormal.CREDIT,
                        index: 1,
                    },
                ]
                : [];
        };
        this.getPaymentEntryAdjustmentEntry = (invoice, ratio) => {
            const adjustmentAmount = (0, lodash_1.defaultTo)(invoice.adjustmentLocal, 0);
            return invoice.adjustmentLocal
                ? [
                    {
                        ...this.cashEntriesCommonEntry,
                        debit: adjustmentAmount < 0 ? Math.abs(adjustmentAmount) * ratio : 0,
                        credit: adjustmentAmount > 0 ? adjustmentAmount * ratio : 0,
                        accountId: this.otherChargesAccountId,
                        accountNormal: Account_1.AccountNormal.CREDIT,
                        index: 1,
                    },
                ]
                : [];
        };
        this.getPaymentEntryCashEntries = (entry) => {
            const invoice = entry.invoice;
            const ratio = this.getPaymentEntryRatio(entry);
            if (!invoice || ratio <= 0) {
                return [];
            }
            return [
                this.getPaymentEntryDepositEntry(entry),
                ...this.getPaymentEntryIncomeEntries(invoice, ratio),
                ...this.getPaymentEntryTaxEntries(invoice, ratio),
                ...this.getPaymentEntryDiscountEntry(invoice, ratio),
                ...this.getPaymentEntryAdjustmentEntry(invoice, ratio),
            ];
        };
        this.getLedger = () => {
            return new Ledger_1.Ledger(this.GLEntries());
        };
        this.paymentReceived = paymentReceived;
    }
    setTaxPayableAccountId(taxPayableAccountId) {
        this.taxPayableAccountId = taxPayableAccountId;
        return this;
    }
    setDiscountAccountId(discountAccountId) {
        this.discountAccountId = discountAccountId;
        return this;
    }
    setOtherChargesAccountId(otherChargesAccountId) {
        this.otherChargesAccountId = otherChargesAccountId;
        return this;
    }
    get cashEntriesCommonEntry() {
        return {
            credit: 0,
            debit: 0,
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
            indexGroup: 50,
            basis: AccountingBasis_1.AccountingBasis.Cash,
        };
    }
    GLEntries() {
        return (this.paymentReceived.entries || []).flatMap(this.getPaymentEntryCashEntries);
    }
}
exports.PaymentReceivedCashGL = PaymentReceivedCashGL;
//# sourceMappingURL=PaymentReceivedCashGL.js.map