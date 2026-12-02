"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JournalEntry = void 0;
class JournalEntry {
    constructor(entry) {
        const defaults = {
            credit: 0,
            debit: 0,
        };
        this.entry = { ...defaults, ...entry };
    }
}
exports.JournalEntry = JournalEntry;
//# sourceMappingURL=JournalEntry.js.map