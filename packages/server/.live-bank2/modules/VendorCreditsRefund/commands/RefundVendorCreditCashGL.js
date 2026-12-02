"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefundVendorCreditCashGL = void 0;
const lodash_1 = require("lodash");
const Ledger_1 = require("../../Ledger/Ledger");
const Account_1 = require("../../../interfaces/Account");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
class RefundVendorCreditCashGL {
    constructor(refundVendorCredit) {
        this.getLedger = () => {
            return new Ledger_1.Ledger(this.GLEntries());
        };
        this.refundVendorCredit = refundVendorCredit;
    }
    setPurchaseDiscountAccountId(purchaseDiscountAccountId) {
        this.purchaseDiscountAccountId = purchaseDiscountAccountId;
        return this;
    }
    setOtherExpensesAccountId(otherExpensesAccountId) {
        this.otherExpensesAccountId = otherExpensesAccountId;
        return this;
    }
    get cashEntriesCommonEntry() {
        return {
            credit: 0,
            debit: 0,
            currencyCode: this.refundVendorCredit.currencyCode,
            exchangeRate: this.refundVendorCredit.exchangeRate,
            transactionId: this.refundVendorCredit.id,
            transactionType: 'RefundVendorCredit',
            referenceNumber: this.refundVendorCredit.referenceNo,
            date: this.refundVendorCredit.date,
            createdAt: this.refundVendorCredit.createdAt,
            note: this.refundVendorCredit.description,
            branchId: this.refundVendorCredit.branchId,
            indexGroup: 50,
            basis: AccountingBasis_1.AccountingBasis.Cash,
        };
    }
    get vendorCredit() {
        return this.refundVendorCredit.vendorCredit;
    }
    get refundLocalAmount() {
        const exchangeRate = (0, lodash_1.defaultTo)(this.vendorCredit?.exchangeRate, (0, lodash_1.defaultTo)(this.refundVendorCredit.exchangeRate, 1));
        return (0, lodash_1.defaultTo)(this.refundVendorCredit.amount, 0) * exchangeRate;
    }
    get refundRatio() {
        const vendorCreditTotalLocal = (0, lodash_1.defaultTo)(this.vendorCredit?.totalLocal, 0);
        if (vendorCreditTotalLocal <= 0) {
            return 0;
        }
        return this.refundLocalAmount / vendorCreditTotalLocal;
    }
    get refundEntry() {
        return {
            ...this.cashEntriesCommonEntry,
            debit: this.refundLocalAmount,
            accountId: this.refundVendorCredit.depositAccountId,
            index: 1,
            accountNormal: Account_1.AccountNormal.DEBIT,
        };
    }
    getVendorCreditItemEntry(item, index) {
        const commonEntry = this.cashEntriesCommonEntry;
        const exchangeRate = (0, lodash_1.defaultTo)(this.vendorCredit?.exchangeRate, 1);
        return {
            ...commonEntry,
            credit: item.totalExcludingTax * exchangeRate * this.refundRatio,
            accountId: 'inventory' === item.item.type
                ? item.item.inventoryAccountId
                : item.costAccountId || item.item.costAccountId,
            note: item.description,
            index: index + 2,
            itemId: item.itemId,
            accountNormal: Account_1.AccountNormal.DEBIT,
        };
    }
    get discountEntry() {
        const discountAmountLocal = this.vendorCredit?.discountAmountLocal;
        if (!discountAmountLocal) {
            return [];
        }
        return [
            {
                ...this.cashEntriesCommonEntry,
                debit: discountAmountLocal * this.refundRatio,
                accountId: this.purchaseDiscountAccountId,
                accountNormal: Account_1.AccountNormal.DEBIT,
                index: 1,
            },
        ];
    }
    get adjustmentEntry() {
        const adjustmentLocal = this.vendorCredit?.adjustmentLocal;
        if (!adjustmentLocal) {
            return [];
        }
        const adjustmentAmount = Math.abs(adjustmentLocal) * this.refundRatio;
        return [
            {
                ...this.cashEntriesCommonEntry,
                credit: adjustmentLocal > 0 ? adjustmentAmount : 0,
                debit: adjustmentLocal < 0 ? adjustmentAmount : 0,
                accountId: this.otherExpensesAccountId,
                accountNormal: Account_1.AccountNormal.DEBIT,
                index: 1,
            },
        ];
    }
    GLEntries() {
        const vendorCredit = this.vendorCredit;
        if (!vendorCredit || this.refundRatio <= 0) {
            return [];
        }
        const itemsEntries = (vendorCredit.entries || []).map((item, index) => this.getVendorCreditItemEntry(item, index));
        return [
            this.refundEntry,
            ...this.discountEntry,
            ...this.adjustmentEntry,
            ...itemsEntries,
        ];
    }
}
exports.RefundVendorCreditCashGL = RefundVendorCreditCashGL;
//# sourceMappingURL=RefundVendorCreditCashGL.js.map