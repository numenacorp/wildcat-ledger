"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecurringJournalEntryTrackingCategory = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../../models/Model");
class RecurringJournalEntryTrackingCategory extends Model_1.BaseModel {
    static get tableName() {
        return 'recurring_journal_entry_tracking_categories';
    }
    static get idColumn() {
        return ['recurringJournalEntryId', 'categoryId'];
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get relationMappings() {
        const { TrackingCategory, } = require('../../../TrackingCategories/models/TrackingCategory');
        const { TrackingCategoryOption, } = require('../../../TrackingCategories/models/TrackingCategoryOption');
        const { RecurringJournalEntry } = require('./RecurringJournalEntry');
        return {
            category: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TrackingCategory,
                join: {
                    from: 'recurring_journal_entry_tracking_categories.categoryId',
                    to: 'tracking_categories.id',
                },
            },
            option: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TrackingCategoryOption,
                join: {
                    from: 'recurring_journal_entry_tracking_categories.optionId',
                    to: 'tracking_category_options.id',
                },
            },
            recurringJournalEntry: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: RecurringJournalEntry,
                join: {
                    from: 'recurring_journal_entry_tracking_categories.recurringJournalEntryId',
                    to: 'recurring_journal_entries.id',
                },
            },
        };
    }
}
exports.RecurringJournalEntryTrackingCategory = RecurringJournalEntryTrackingCategory;
//# sourceMappingURL=RecurringJournalEntryTrackingCategory.js.map