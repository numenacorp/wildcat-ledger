"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoiceAccrualGL = void 0;
const R = require("ramda");
const Accounts_types_1 = require("../../Accounts/Accounts.types");
const Ledger_1 = require("../../Ledger/Ledger");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
class InvoiceAccrualGL {
    constructor(saleInvoice) {
        this.getInvoiceItemEntry = R.curry((entry, index) => {
            const commonEntry = this.invoiceGLCommonEntry;
            const localAmount = entry.totalExcludingTax * this.saleInvoice.exchangeRate;
            return {
                ...commonEntry,
                credit: localAmount,
                accountId: entry.sellAccountId,
                note: entry.description,
                index: index + 2,
                itemId: entry.itemId,
                accountNormal: Accounts_types_1.AccountNormal.CREDIT,
                taxRateId: entry.taxRateId,
                taxRate: entry.taxRate,
            };
        });
        this.getInvoiceGLEntries = () => {
            const creditEntries = this.saleInvoice.entries.map((entry, index) => this.getInvoiceItemEntry(entry, index));
            const taxEntries = this.saleInvoice.entries
                .filter((entry) => entry.taxAmount > 0)
                .map((entry, index) => this.getInvoiceTaxEntry(entry, index));
            return [
                this.invoiceReceivableEntry,
                ...creditEntries,
                ...taxEntries,
                this.invoiceDiscountEntry,
                this.adjustmentEntry,
            ];
        };
        this.getInvoiceLedger = () => {
            const entries = this.getInvoiceGLEntries();
            return new Ledger_1.Ledger(entries);
        };
        this.saleInvoice = saleInvoice;
    }
    setARAccountId(ARAccountId) {
        this.ARAccountId = ARAccountId;
    }
    setTaxPayableAccountId(taxPayableAccountId) {
        this.taxPayableAccountId = taxPayableAccountId;
    }
    setDiscountAccountId(discountAccountId) {
        this.discountAccountId = discountAccountId;
    }
    setOtherChargesAccountId(otherChargesAccountId) {
        this.otherChargesAccountId = otherChargesAccountId;
    }
    get invoiceGLCommonEntry() {
        return {
            credit: 0,
            debit: 0,
            currencyCode: this.saleInvoice.currencyCode,
            exchangeRate: this.saleInvoice.exchangeRate,
            transactionType: 'SaleInvoice',
            transactionId: this.saleInvoice.id,
            date: this.saleInvoice.invoiceDate,
            userId: this.saleInvoice.userId,
            transactionNumber: this.saleInvoice.invoiceNo,
            referenceNumber: this.saleInvoice.referenceNo,
            createdAt: this.saleInvoice.createdAt,
            indexGroup: 10,
            branchId: this.saleInvoice.branchId,
            basis: AccountingBasis_1.AccountingBasis.Accrual,
        };
    }
    get invoiceReceivableEntry() {
        const commonEntry = this.invoiceGLCommonEntry;
        return {
            ...commonEntry,
            debit: this.saleInvoice.totalLocal,
            accountId: this.ARAccountId,
            contactId: this.saleInvoice.customerId,
            accountNormal: Accounts_types_1.AccountNormal.DEBIT,
            index: 1,
        };
    }
    getInvoiceTaxEntry(entry, index) {
        const commonEntry = this.invoiceGLCommonEntry;
        return {
            ...commonEntry,
            credit: entry.taxAmount * this.saleInvoice.exchangeRate,
            accountId: this.taxPayableAccountId,
            index: index + 1,
            indexGroup: 30,
            accountNormal: Accounts_types_1.AccountNormal.CREDIT,
            taxRateId: entry.taxRateId,
            taxRate: entry.taxRate,
        };
    }
    get invoiceDiscountEntry() {
        const commonEntry = this.invoiceGLCommonEntry;
        return {
            ...commonEntry,
            debit: this.saleInvoice.discountAmountLocal,
            accountId: this.discountAccountId,
            accountNormal: Accounts_types_1.AccountNormal.CREDIT,
            index: 1,
        };
    }
    get adjustmentEntry() {
        const commonEntry = this.invoiceGLCommonEntry;
        const adjustmentAmount = Math.abs(this.saleInvoice.adjustmentLocal);
        return {
            ...commonEntry,
            debit: this.saleInvoice.adjustmentLocal < 0 ? adjustmentAmount : 0,
            credit: this.saleInvoice.adjustmentLocal > 0 ? adjustmentAmount : 0,
            accountId: this.otherChargesAccountId,
            accountNormal: Accounts_types_1.AccountNormal.CREDIT,
            index: 1,
        };
    }
}
exports.InvoiceAccrualGL = InvoiceAccrualGL;
//# sourceMappingURL=InvoiceAccrualGL.js.map