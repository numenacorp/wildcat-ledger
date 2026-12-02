"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualJournalEntryTrackingCategory = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class ManualJournalEntryTrackingCategory extends Model_1.BaseModel {
    static get tableName() {
        return 'manual_journal_entry_tracking_categories';
    }
    static get idColumn() {
        return ['manualJournalEntryId', 'categoryId'];
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get relationMappings() {
        const { TrackingCategory } = require('./TrackingCategory');
        const { TrackingCategoryOption } = require('./TrackingCategoryOption');
        const { ManualJournalEntry, } = require('../../ManualJournals/models/ManualJournalEntry');
        return {
            category: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TrackingCategory,
                join: {
                    from: 'manual_journal_entry_tracking_categories.categoryId',
                    to: 'tracking_categories.id',
                },
            },
            option: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TrackingCategoryOption,
                join: {
                    from: 'manual_journal_entry_tracking_categories.optionId',
                    to: 'tracking_category_options.id',
                },
            },
            manualJournalEntry: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: ManualJournalEntry,
                join: {
                    from: 'manual_journal_entry_tracking_categories.manualJournalEntryId',
                    to: 'manual_journals_entries.id',
                },
            },
        };
    }
}
exports.ManualJournalEntryTrackingCategory = ManualJournalEntryTrackingCategory;
//# sourceMappingURL=ManualJournalEntryTrackingCategory.js.map