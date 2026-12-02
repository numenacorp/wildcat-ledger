"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualJournalEntry = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class ManualJournalEntry extends Model_1.BaseModel {
    static get tableName() {
        return 'manual_journals_entries';
    }
    get timestamps() {
        return [];
    }
    static get relationMappings() {
        const { Account } = require('../../Accounts/models/Account.model');
        const { Contact } = require('../../Contacts/models/Contact');
        const { Branch } = require('../../Branches/models/Branch.model');
        const { ManualJournalEntryTrackingCategory, } = require('../../TrackingCategories/models/ManualJournalEntryTrackingCategory');
        return {
            account: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'manual_journals_entries.accountId',
                    to: 'accounts.id',
                },
            },
            contact: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Contact,
                join: {
                    from: 'manual_journals_entries.contactId',
                    to: 'contacts.id',
                },
            },
            branch: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Branch,
                join: {
                    from: 'manual_journals_entries.branchId',
                    to: 'branches.id',
                },
            },
            trackingCategories: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: ManualJournalEntryTrackingCategory,
                join: {
                    from: 'manual_journals_entries.id',
                    to: 'manual_journal_entry_tracking_categories.manualJournalEntryId',
                },
            },
        };
    }
}
exports.ManualJournalEntry = ManualJournalEntry;
//# sourceMappingURL=ManualJournalEntry.js.map