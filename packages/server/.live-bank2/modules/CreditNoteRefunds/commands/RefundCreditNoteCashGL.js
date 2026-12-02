"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefundCreditNoteCashGL = void 0;
const lodash_1 = require("lodash");
const Ledger_1 = require("../../Ledger/Ledger");
const Account_1 = require("../../../interfaces/Account");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
class RefundCreditNoteCashGL {
    constructor(refundCreditNote) {
        this.getLedger = () => {
            return new Ledger_1.Ledger(this.GLEntries());
        };
        this.refundCreditNote = refundCreditNote;
    }
    setDiscountAccountId(discountAccountId) {
        this.discountAccountId = discountAccountId;
        return this;
    }
    setAdjustmentAccountId(adjustmentAccountId) {
        this.adjustmentAccountId = adjustmentAccountId;
        return this;
    }
    get cashEntriesCommonEntry() {
        return {
            credit: 0,
            debit: 0,
            currencyCode: this.refundCreditNote.currencyCode,
            exchangeRate: this.refundCreditNote.exchangeRate,
            transactionId: this.refundCreditNote.id,
            transactionType: 'RefundCreditNote',
            referenceNumber: this.refundCreditNote.referenceNo,
            date: this.refundCreditNote.date,
            createdAt: this.refundCreditNote.createdAt,
            note: this.refundCreditNote.description,
            branchId: this.refundCreditNote.branchId,
            indexGroup: 50,
            basis: AccountingBasis_1.AccountingBasis.Cash,
        };
    }
    get refundRatio() {
        const creditNoteTotalLocal = (0, lodash_1.defaultTo)(this.refundCreditNote.creditNote?.totalLocal, 0);
        if (creditNoteTotalLocal <= 0) {
            return 0;
        }
        return this.refundCreditNote.amount / creditNoteTotalLocal;
    }
    get refundEntry() {
        return {
            ...this.cashEntriesCommonEntry,
            credit: this.refundCreditNote.amount,
            accountId: this.refundCreditNote.fromAccountId,
            index: 1,
            accountNormal: Account_1.AccountNormal.DEBIT,
        };
    }
    getCreditNoteItemEntry(item, index) {
        const commonEntry = this.cashEntriesCommonEntry;
        const exchangeRate = (0, lodash_1.defaultTo)(this.refundCreditNote.creditNote?.exchangeRate, 1);
        return {
            ...commonEntry,
            debit: item.totalExcludingTax * exchangeRate * this.refundRatio,
            accountId: item.sellAccountId || item.item.sellAccountId,
            note: item.description,
            index: index + 2,
            itemId: item.itemId,
            accountNormal: Account_1.AccountNormal.CREDIT,
        };
    }
    get discountEntry() {
        const discountAmountLocal = this.refundCreditNote.creditNote?.discountAmountLocal;
        if (!discountAmountLocal) {
            return [];
        }
        return [
            {
                ...this.cashEntriesCommonEntry,
                credit: discountAmountLocal * this.refundRatio,
                accountId: this.discountAccountId,
                accountNormal: Account_1.AccountNormal.CREDIT,
                index: 1,
            },
        ];
    }
    get adjustmentEntry() {
        const adjustmentLocal = this.refundCreditNote.creditNote?.adjustmentLocal;
        if (!adjustmentLocal) {
            return [];
        }
        const adjustmentAmount = Math.abs(adjustmentLocal) * this.refundRatio;
        return [
            {
                ...this.cashEntriesCommonEntry,
                credit: adjustmentLocal < 0 ? adjustmentAmount : 0,
                debit: adjustmentLocal > 0 ? adjustmentAmount : 0,
                accountId: this.adjustmentAccountId,
                accountNormal: Account_1.AccountNormal.CREDIT,
                index: 1,
            },
        ];
    }
    GLEntries() {
        const creditNote = this.refundCreditNote.creditNote;
        if (!creditNote || this.refundRatio <= 0) {
            return [];
        }
        const itemsEntries = (creditNote.entries || []).map((item, index) => this.getCreditNoteItemEntry(item, index));
        return [
            this.refundEntry,
            ...this.discountEntry,
            ...this.adjustmentEntry,
            ...itemsEntries,
        ];
    }
}
exports.RefundCreditNoteCashGL = RefundCreditNoteCashGL;
//# sourceMappingURL=RefundCreditNoteCashGL.js.map