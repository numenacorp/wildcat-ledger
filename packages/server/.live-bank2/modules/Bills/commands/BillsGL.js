"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillGL = void 0;
const moment = require("moment");
const Accounts_types_1 = require("../../Accounts/Accounts.types");
const Ledger_1 = require("../../Ledger/Ledger");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
class BillGL {
    constructor(bill, itemAllocatedCosts = [], landedCostLedgerEntries = []) {
        this.getBillTaxEntries = () => {
            return this.bill.entries
                .filter((entry) => entry.taxAmount > 0)
                .map((entry, index) => this.getBillTaxEntry(entry, index));
        };
        this.getBillGLEntries = () => {
            const payableEntry = this.billPayableEntry;
            const itemsEntries = this.bill.entries.map((entry, index) => this.getBillItemEntry(entry, index));
            const landedCostEntries = this.landedCostLedgerEntries.map((landedCost, index) => this.getBillLandedCostEntry(landedCost, index));
            return [
                payableEntry,
                ...itemsEntries,
                ...landedCostEntries,
                ...this.getBillTaxEntries(),
                this.purchaseDiscountEntry,
                this.adjustmentEntry,
            ];
        };
        this.getBillLedger = () => {
            const entries = this.getBillGLEntries();
            return new Ledger_1.Ledger(entries);
        };
        this.bill = bill;
        this.itemAllocatedCosts = new Map(itemAllocatedCosts.map((item) => [item.entryId, item.amount]));
        this.landedCostLedgerEntries = landedCostLedgerEntries;
    }
    setPayableAccountId(payableAccountId) {
        this.payableAccountId = payableAccountId;
        return this;
    }
    setTaxPayableAccountId(taxPayableAccountId) {
        this.taxPayableAccountId = taxPayableAccountId;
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
    get billCommonEntry() {
        return {
            basis: AccountingBasis_1.AccountingBasis.Accrual,
            debit: 0,
            credit: 0,
            currencyCode: this.bill.currencyCode,
            exchangeRate: this.bill.exchangeRate || 1,
            transactionId: this.bill.id,
            transactionType: 'Bill',
            date: moment(this.bill.billDate).format('YYYY-MM-DD'),
            userId: this.bill.userId,
            referenceNumber: this.bill.referenceNo,
            transactionNumber: this.bill.billNumber,
            branchId: this.bill.branchId,
            projectId: this.bill.projectId,
            createdAt: this.bill.createdAt,
        };
    }
    getBillItemEntry(entry, index) {
        const commonJournalMeta = this.billCommonEntry;
        const totalLocal = this.bill.exchangeRate * entry.totalExcludingTax;
        const landedCostAmount = this.itemAllocatedCosts.get(entry.id) ?? 0;
        return {
            ...commonJournalMeta,
            debit: totalLocal + landedCostAmount,
            accountId: ['inventory'].indexOf(entry.item.type) !== -1
                ? entry.item.inventoryAccountId
                : entry.costAccountId,
            index: index + 1,
            indexGroup: 10,
            itemId: entry.itemId,
            accountNormal: Accounts_types_1.AccountNormal.DEBIT,
        };
    }
    getBillLandedCostEntry(landedCost, _index) {
        const commonJournalMeta = this.billCommonEntry;
        return {
            ...commonJournalMeta,
            credit: landedCost.amount,
            accountId: landedCost.costAccountId,
            accountNormal: Accounts_types_1.AccountNormal.DEBIT,
            index: 1,
            indexGroup: 20,
        };
    }
    get billPayableEntry() {
        const commonJournalMeta = this.billCommonEntry;
        return {
            ...commonJournalMeta,
            credit: this.bill.totalLocal,
            accountId: this.payableAccountId,
            contactId: this.bill.vendorId,
            accountNormal: Accounts_types_1.AccountNormal.CREDIT,
            index: 1,
            indexGroup: 5,
        };
    }
    getBillTaxEntry(entry, index) {
        const commonJournalMeta = this.billCommonEntry;
        return {
            ...commonJournalMeta,
            debit: entry.taxAmount * (this.bill.exchangeRate || 1),
            index,
            indexGroup: 30,
            accountId: this.taxPayableAccountId,
            accountNormal: Accounts_types_1.AccountNormal.CREDIT,
            taxRateId: entry.taxRateId,
            taxRate: entry.taxRate,
        };
    }
    get purchaseDiscountEntry() {
        const commonEntry = this.billCommonEntry;
        return {
            ...commonEntry,
            credit: this.bill.discountAmountLocal,
            accountId: this.purchaseDiscountAccountId,
            accountNormal: Accounts_types_1.AccountNormal.DEBIT,
            index: 1,
            indexGroup: 40,
        };
    }
    get adjustmentEntry() {
        const commonEntry = this.billCommonEntry;
        const adjustmentAmount = Math.abs(this.bill.adjustmentLocal);
        return {
            ...commonEntry,
            debit: this.bill.adjustmentLocal > 0 ? adjustmentAmount : 0,
            credit: this.bill.adjustmentLocal < 0 ? adjustmentAmount : 0,
            accountId: this.otherExpensesAccountId,
            accountNormal: Accounts_types_1.AccountNormal.DEBIT,
            index: 1,
            indexGroup: 40,
        };
    }
}
exports.BillGL = BillGL;
//# sourceMappingURL=BillsGL.js.map