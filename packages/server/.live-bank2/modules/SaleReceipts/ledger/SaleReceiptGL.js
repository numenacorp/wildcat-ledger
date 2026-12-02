"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleReceiptGL = void 0;
const R = require("ramda");
const Accounts_types_1 = require("../../Accounts/Accounts.types");
const Ledger_1 = require("../../Ledger/Ledger");
class SaleReceiptGL {
    constructor(saleReceipt) {
        this.getIncomeGLCommonEntry = () => {
            return {
                currencyCode: this.saleReceipt.currencyCode,
                exchangeRate: this.saleReceipt.exchangeRate,
                transactionType: 'SaleReceipt',
                transactionId: this.saleReceipt.id,
                date: this.saleReceipt.receiptDate,
                transactionNumber: this.saleReceipt.receiptNumber,
                referenceNumber: this.saleReceipt.referenceNo,
                createdAt: this.saleReceipt.createdAt,
                credit: 0,
                debit: 0,
                userId: this.saleReceipt.userId,
                branchId: this.saleReceipt.branchId,
            };
        };
        this.getReceiptIncomeItemEntry = R.curry((entry, index) => {
            const commonEntry = this.getIncomeGLCommonEntry();
            const totalLocal = entry.totalExcludingTax * this.saleReceipt.exchangeRate;
            return {
                ...commonEntry,
                credit: totalLocal,
                accountId: entry.item.sellAccountId,
                note: entry.description,
                index: index + 2,
                itemId: entry.itemId,
                accountNormal: Accounts_types_1.AccountNormal.CREDIT,
            };
        });
        this.getReceiptDepositEntry = () => {
            const commonEntry = this.getIncomeGLCommonEntry();
            return {
                ...commonEntry,
                debit: this.saleReceipt.totalLocal,
                accountId: this.saleReceipt.depositAccountId,
                index: 1,
                accountNormal: Accounts_types_1.AccountNormal.DEBIT,
            };
        };
        this.getDiscountEntry = () => {
            const commonEntry = this.getIncomeGLCommonEntry();
            return {
                ...commonEntry,
                debit: this.saleReceipt.discountAmountLocal,
                accountId: this.discountAccountId,
                index: 1,
                accountNormal: Accounts_types_1.AccountNormal.CREDIT,
            };
        };
        this.getAdjustmentEntry = () => {
            const commonEntry = this.getIncomeGLCommonEntry();
            const adjustmentAmount = Math.abs(this.saleReceipt.adjustmentLocal);
            return {
                ...commonEntry,
                debit: this.saleReceipt.adjustmentLocal < 0 ? adjustmentAmount : 0,
                credit: this.saleReceipt.adjustmentLocal > 0 ? adjustmentAmount : 0,
                accountId: this.otherChargesAccountId,
                accountNormal: Accounts_types_1.AccountNormal.CREDIT,
                index: 1,
            };
        };
        this.getIncomeGLEntries = () => {
            const getItemEntry = this.getReceiptIncomeItemEntry;
            const creditEntries = this.saleReceipt.entries.map((e, index) => getItemEntry(e, index));
            const depositEntry = this.getReceiptDepositEntry();
            const discountEntry = this.getDiscountEntry();
            const adjustmentEntry = this.getAdjustmentEntry();
            return [depositEntry, ...creditEntries, discountEntry, adjustmentEntry];
        };
        this.getIncomeLedger = () => {
            const entries = this.getIncomeGLEntries();
            return new Ledger_1.Ledger(entries);
        };
        this.saleReceipt = saleReceipt;
    }
    setDiscountAccountId(discountAccountId) {
        this.discountAccountId = discountAccountId;
        return this;
    }
    setOtherChargesAccountId(otherChargesAccountId) {
        this.otherChargesAccountId = otherChargesAccountId;
        return this;
    }
}
exports.SaleReceiptGL = SaleReceiptGL;
//# sourceMappingURL=SaleReceiptGL.js.map