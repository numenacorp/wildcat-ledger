"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillPaymentCashGL = void 0;
const moment = require("moment");
const lodash_1 = require("lodash");
const Ledger_1 = require("../../Ledger/Ledger");
const Account_1 = require("../../../interfaces/Account");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
class BillPaymentCashGL {
    constructor(billPayment) {
        this.getPaymentEntryLocalAmount = (entry) => {
            return entry.paymentAmount * (0, lodash_1.defaultTo)(this.billPayment.exchangeRate, 1);
        };
        this.getPaymentEntryRatio = (entry) => {
            const billTotalLocal = (0, lodash_1.defaultTo)(entry.bill?.totalLocal, 0);
            const paidLocalAmount = this.getPaymentEntryLocalAmount(entry);
            if (billTotalLocal <= 0) {
                return 0;
            }
            return paidLocalAmount / billTotalLocal;
        };
        this.getPaymentEntryPaymentAccountEntry = (entry) => {
            return {
                ...this.cashEntriesCommonEntry,
                credit: this.getPaymentEntryLocalAmount(entry),
                accountId: this.billPayment.paymentAccountId,
                index: 1,
                accountNormal: Account_1.AccountNormal.DEBIT,
            };
        };
        this.getPaymentEntryItemEntries = (bill, ratio) => {
            const billEntries = bill.entries || [];
            const billExchangeRate = (0, lodash_1.defaultTo)(bill.exchangeRate, 1);
            return billEntries.map((item, index) => this.getBillItemCashEntry(item, index, ratio, billExchangeRate));
        };
        this.getPaymentEntryTaxEntries = (bill, ratio) => {
            const billEntries = bill.entries || [];
            const billExchangeRate = (0, lodash_1.defaultTo)(bill.exchangeRate, 1);
            return billEntries
                .filter((item) => item.taxAmount > 0)
                .map((item, index) => ({
                ...this.cashEntriesCommonEntry,
                debit: item.taxAmount * billExchangeRate * ratio,
                accountId: this.taxPayableAccountId,
                index: billEntries.length + index + 2,
                accountNormal: Account_1.AccountNormal.CREDIT,
                taxRateId: item.taxRateId,
                taxRate: item.taxRate,
            }));
        };
        this.getPaymentEntryDiscountEntry = (bill, ratio) => {
            return bill.discountAmountLocal
                ? [
                    {
                        ...this.cashEntriesCommonEntry,
                        credit: bill.discountAmountLocal * ratio,
                        accountId: this.purchaseDiscountAccountId,
                        accountNormal: Account_1.AccountNormal.DEBIT,
                        index: 1,
                    },
                ]
                : [];
        };
        this.getPaymentEntryAdjustmentEntry = (bill, ratio) => {
            const adjustmentAmount = (0, lodash_1.defaultTo)(bill.adjustmentLocal, 0);
            return bill.adjustmentLocal
                ? [
                    {
                        ...this.cashEntriesCommonEntry,
                        debit: adjustmentAmount > 0 ? adjustmentAmount * ratio : 0,
                        credit: adjustmentAmount < 0 ? Math.abs(adjustmentAmount) * ratio : 0,
                        accountId: this.otherExpensesAccountId,
                        accountNormal: Account_1.AccountNormal.DEBIT,
                        index: 1,
                    },
                ]
                : [];
        };
        this.getPaymentEntryCashEntries = (entry) => {
            const bill = entry.bill;
            const ratio = this.getPaymentEntryRatio(entry);
            if (!bill || ratio <= 0) {
                return [];
            }
            return [
                this.getPaymentEntryPaymentAccountEntry(entry),
                ...this.getPaymentEntryItemEntries(bill, ratio),
                ...this.getPaymentEntryTaxEntries(bill, ratio),
                ...this.getPaymentEntryDiscountEntry(bill, ratio),
                ...this.getPaymentEntryAdjustmentEntry(bill, ratio),
            ];
        };
        this.getBillItemCashEntry = (item, index, ratio, billExchangeRate) => {
            return {
                ...this.cashEntriesCommonEntry,
                debit: item.totalExcludingTax * billExchangeRate * ratio,
                accountId: ['inventory'].indexOf(item.item.type) !== -1
                    ? item.item.inventoryAccountId
                    : item.costAccountId,
                index: index + 2,
                itemId: item.itemId,
                accountNormal: Account_1.AccountNormal.DEBIT,
            };
        };
        this.getLedger = () => {
            return new Ledger_1.Ledger(this.GLEntries());
        };
        this.billPayment = billPayment;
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
    get cashEntriesCommonEntry() {
        return {
            credit: 0,
            debit: 0,
            currencyCode: this.billPayment.currencyCode,
            exchangeRate: this.billPayment.exchangeRate,
            transactionId: this.billPayment.id,
            transactionType: 'BillPayment',
            transactionNumber: this.billPayment.paymentNumber,
            referenceNumber: this.billPayment.reference,
            date: moment(this.billPayment.paymentDate).format('YYYY-MM-DD'),
            createdAt: this.billPayment.createdAt,
            branchId: this.billPayment.branchId,
            indexGroup: 50,
            basis: AccountingBasis_1.AccountingBasis.Cash,
        };
    }
    GLEntries() {
        return this.billPayment.entries.flatMap(this.getPaymentEntryCashEntries);
    }
}
exports.BillPaymentCashGL = BillPaymentCashGL;
//# sourceMappingURL=BillPaymentCashGL.js.map