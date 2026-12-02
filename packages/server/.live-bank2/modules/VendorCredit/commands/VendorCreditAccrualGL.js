"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorCreditAccrualGL = void 0;
const Account_1 = require("../../../interfaces/Account");
const Ledger_1 = require("../../Ledger/Ledger");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
class VendorCreditAccrualGL {
    constructor(vendorCredit) {
        this.vendorCredit = vendorCredit;
    }
    setAPAccountId(APAccountId) {
        this.APAccountId = APAccountId;
        return this;
    }
    setPurchaseDiscountAccountId(purchaseDiscountAccountId) {
        this.purchaseDiscountAccountId = purchaseDiscountAccountId;
        return this;
    }
    setOtherExpensesAccountId(otherExpensesAccountId) {
        this.otherExpensesAccountId = otherExpensesAccountId;
        return this;
    }
    get vendorCreditGLCommonEntry() {
        return {
            date: this.vendorCredit.vendorCreditDate,
            currencyCode: this.vendorCredit.currencyCode,
            exchangeRate: this.vendorCredit.exchangeRate,
            transactionId: this.vendorCredit.id,
            transactionType: 'VendorCredit',
            transactionNumber: this.vendorCredit.vendorCreditNumber,
            referenceNumber: this.vendorCredit.referenceNo,
            credit: 0,
            debit: 0,
            branchId: this.vendorCredit.branchId,
            basis: AccountingBasis_1.AccountingBasis.Accrual,
        };
    }
    get vendorCreditPayableGLEntry() {
        const commonEntity = this.vendorCreditGLCommonEntry;
        return {
            ...commonEntity,
            debit: this.vendorCredit.totalLocal,
            accountId: this.APAccountId,
            contactId: this.vendorCredit.vendorId,
            accountNormal: Account_1.AccountNormal.CREDIT,
            index: 1,
        };
    }
    getVendorCreditGLItemEntry(entry, index) {
        const commonEntity = this.vendorCreditGLCommonEntry;
        const totalLocal = entry.totalExcludingTax * this.vendorCredit.exchangeRate;
        return {
            ...commonEntity,
            credit: totalLocal,
            index: index + 2,
            itemId: entry.itemId,
            accountId: 'inventory' === entry.item.type
                ? entry.item.inventoryAccountId
                : entry.costAccountId || entry.item.costAccountId,
            accountNormal: Account_1.AccountNormal.DEBIT,
        };
    }
    get discountEntry() {
        const commonEntry = this.vendorCreditGLCommonEntry;
        return {
            ...commonEntry,
            debit: this.vendorCredit.discountAmountLocal,
            accountId: this.purchaseDiscountAccountId,
            accountNormal: Account_1.AccountNormal.DEBIT,
            index: 1,
            indexGroup: 40,
        };
    }
    get adjustmentEntry() {
        const commonEntry = this.vendorCreditGLCommonEntry;
        const adjustmentAmount = Math.abs(this.vendorCredit.adjustmentLocal);
        return {
            ...commonEntry,
            credit: this.vendorCredit.adjustmentLocal > 0 ? adjustmentAmount : 0,
            debit: this.vendorCredit.adjustmentLocal < 0 ? adjustmentAmount : 0,
            accountId: this.otherExpensesAccountId,
            accountNormal: Account_1.AccountNormal.DEBIT,
            index: 1,
            indexGroup: 40,
        };
    }
    getVendorCreditGLEntries() {
        const payableEntry = this.vendorCreditPayableGLEntry;
        const itemsEntries = this.vendorCredit.entries.map((entry, index) => this.getVendorCreditGLItemEntry(entry, index));
        const discountEntry = this.discountEntry;
        const adjustmentEntry = this.adjustmentEntry;
        return [payableEntry, discountEntry, adjustmentEntry, ...itemsEntries];
    }
    getVendorCreditLedger() {
        const entries = this.getVendorCreditGLEntries();
        return new Ledger_1.Ledger(entries);
    }
}
exports.VendorCreditAccrualGL = VendorCreditAccrualGL;
//# sourceMappingURL=VendorCreditAccrualGL.js.map