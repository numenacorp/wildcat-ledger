"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformManualJournalEntry = void 0;
const toTrackingCategoryAssignment = ({ categoryId, optionId, }) => ({
    categoryId,
    optionId,
});
const transformManualJournalEntry = (entry) => ({
    ...entry,
    trackingCategories: (entry.trackingCategories ?? []).map(toTrackingCategoryAssignment),
});
exports.transformManualJournalEntry = transformManualJournalEntry;
//# sourceMappingURL=transformManualJournalEntry.js.map