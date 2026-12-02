"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecurringJournalTransformer = void 0;
const Transformer_1 = require("../../../Transformer/Transformer");
class RecurringJournalTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'startDateFormatted',
                'endDateFormatted',
                'nextJournalDateFormatted',
                'lastJournalDateFormatted',
                'createdAtFormatted',
                'amountFormatted',
                'entries',
            ];
        };
        this.startDateFormatted = (recurringJournal) => {
            return this.formatDate(recurringJournal.startDate);
        };
        this.endDateFormatted = (recurringJournal) => {
            return this.formatDate(recurringJournal.endDate);
        };
        this.nextJournalDateFormatted = (recurringJournal) => {
            return this.formatDate(recurringJournal.nextJournalDate);
        };
        this.lastJournalDateFormatted = (recurringJournal) => {
            return this.formatDate(recurringJournal.lastJournalDate);
        };
        this.createdAtFormatted = (recurringJournal) => {
            return this.formatDate(recurringJournal.createdAt);
        };
        this.amountFormatted = (recurringJournal) => {
            return this.formatNumber(recurringJournal.amount, {
                currencyCode: recurringJournal.currencyCode,
            });
        };
        this.entries = (recurringJournal) => {
            return recurringJournal.entries ?? [];
        };
    }
}
exports.RecurringJournalTransformer = RecurringJournalTransformer;
//# sourceMappingURL=RecurringJournal.transformer.js.map