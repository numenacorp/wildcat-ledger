"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualJournalGL = void 0;
const Ledger_1 = require("../../Ledger/Ledger");
class ManualJournalGL {
    constructor(manualJournal) {
        this.getManualJournalGLedger = () => {
            const entries = this.getManualJournalGLEntries();
            return new Ledger_1.Ledger(entries);
        };
        this.getManualJournalGLEntries = () => {
            return this.manualJournal.entries
                .map((entry) => this.getManualJournalEntry(entry))
                .flat();
        };
        this.manualJournal = manualJournal;
    }
    get manualJournalCommonEntry() {
        return {
            transactionNumber: this.manualJournal.journalNumber,
            referenceNumber: this.manualJournal.reference,
            createdAt: this.manualJournal.createdAt,
            date: this.manualJournal.date,
            currencyCode: this.manualJournal.currencyCode,
            exchangeRate: this.manualJournal.exchangeRate,
            basis: this.manualJournal.basis ?? null,
            transactionType: 'Journal',
            transactionId: this.manualJournal.id,
            userId: this.manualJournal.userId,
        };
    }
    getManualJournalEntry(entry) {
        const commonEntry = this.manualJournalCommonEntry;
        const exchangeRate = this.manualJournal.exchangeRate || 1;
        return {
            ...commonEntry,
            debit: (entry.debit || 0) * exchangeRate,
            credit: (entry.credit || 0) * exchangeRate,
            accountId: entry.accountId,
            contactId: entry.contactId,
            note: entry.note,
            index: entry.index,
            accountNormal: entry.account.accountNormal,
            branchId: entry.branchId,
            projectId: entry.projectId,
            trackingCategories: (entry.trackingCategories ?? []).map((assignment) => ({
                categoryId: assignment.categoryId,
                optionId: assignment.optionId,
            })),
        };
    }
}
exports.ManualJournalGL = ManualJournalGL;
//# sourceMappingURL=ManualJournalGL.js.map