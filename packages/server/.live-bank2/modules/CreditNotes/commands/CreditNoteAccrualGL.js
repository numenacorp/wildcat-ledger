"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditNoteAccrualGL = void 0;
const Account_1 = require("../../../interfaces/Account");
const Ledger_1 = require("../../Ledger/Ledger");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
class CreditNoteAccrualGL {
    constructor(creditNoteModel) {
        this.creditNoteModel = creditNoteModel;
    }
    setARAccountId(ARAccountId) {
        this.ARAccountId = ARAccountId;
        return this;
    }
    setDiscountAccountId(discountAccountId) {
        this.discountAccountId = discountAccountId;
        return this;
    }
    setAdjustmentAccountId(adjustmentAccountId) {
        this.adjustmentAccountId = adjustmentAccountId;
        return this;
    }
    get creditNoteCommonEntry() {
        return {
            date: this.creditNoteModel.creditNoteDate,
            userId: this.creditNoteModel.userId,
            currencyCode: this.creditNoteModel.currencyCode,
            exchangeRate: this.creditNoteModel.exchangeRate,
            transactionType: 'CreditNote',
            transactionId: this.creditNoteModel.id,
            transactionNumber: this.creditNoteModel.creditNoteNumber,
            referenceNumber: this.creditNoteModel.referenceNo,
            createdAt: this.creditNoteModel.createdAt,
            indexGroup: 10,
            credit: 0,
            debit: 0,
            branchId: this.creditNoteModel.branchId,
            basis: AccountingBasis_1.AccountingBasis.Accrual,
        };
    }
    get creditNoteAREntry() {
        const commonEntry = this.creditNoteCommonEntry;
        return {
            ...commonEntry,
            credit: this.creditNoteModel.totalLocal,
            accountId: this.ARAccountId,
            contactId: this.creditNoteModel.customerId,
            index: 1,
            accountNormal: Account_1.AccountNormal.DEBIT,
        };
    }
    getCreditNoteItemEntry(entry, index) {
        const commonEntry = this.creditNoteCommonEntry;
        const totalLocal = entry.totalExcludingTax * this.creditNoteModel.exchangeRate;
        return {
            ...commonEntry,
            debit: totalLocal,
            accountId: entry.sellAccountId || entry.item.sellAccountId,
            note: entry.description,
            index: index + 2,
            itemId: entry.itemId,
            accountNormal: Account_1.AccountNormal.CREDIT,
        };
    }
    get discountEntry() {
        const commonEntry = this.creditNoteCommonEntry;
        return {
            ...commonEntry,
            credit: this.creditNoteModel.discountAmountLocal,
            accountId: this.discountAccountId,
            accountNormal: Account_1.AccountNormal.CREDIT,
            index: 1,
        };
    }
    get adjustmentEntry() {
        const commonEntry = this.creditNoteCommonEntry;
        const adjustmentAmount = Math.abs(this.creditNoteModel.adjustmentLocal);
        return {
            ...commonEntry,
            credit: this.creditNoteModel.adjustmentLocal < 0 ? adjustmentAmount : 0,
            debit: this.creditNoteModel.adjustmentLocal > 0 ? adjustmentAmount : 0,
            accountId: this.adjustmentAccountId,
            accountNormal: Account_1.AccountNormal.CREDIT,
            index: 1,
        };
    }
    getCreditNoteGLEntries() {
        const AREntry = this.creditNoteAREntry;
        const itemsEntries = this.creditNoteModel.entries.map((entry, index) => this.getCreditNoteItemEntry(entry, index));
        const discountEntry = this.discountEntry;
        const adjustmentEntry = this.adjustmentEntry;
        return [AREntry, discountEntry, adjustmentEntry, ...itemsEntries];
    }
    getCreditNoteLedger() {
        const ledgerEntries = this.getCreditNoteGLEntries();
        return new Ledger_1.Ledger(ledgerEntries);
    }
}
exports.CreditNoteAccrualGL = CreditNoteAccrualGL;
//# sourceMappingURL=CreditNoteAccrualGL.js.map