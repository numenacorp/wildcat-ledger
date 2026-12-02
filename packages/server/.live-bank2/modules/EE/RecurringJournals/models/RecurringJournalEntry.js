"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecurringJournalEntry = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../../models/Model");
class RecurringJournalEntry extends Model_1.BaseModel {
    static get tableName() {
        return 'recurring_journal_entries';
    }
    get timestamps() {
        return [];
    }
    static get relationMappings() {
        const { Account } = require('../../../Accounts/models/Account.model');
        const { Contact } = require('../../../Contacts/models/Contact');
        const { Branch } = require('../../../Branches/models/Branch.model');
        const { RecurringJournalEntryTrackingCategory, } = require('./RecurringJournalEntryTrackingCategory');
        return {
            account: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'recurring_journal_entries.accountId',
                    to: 'accounts.id',
                },
            },
            contact: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Contact,
                join: {
                    from: 'recurring_journal_entries.contactId',
                    to: 'contacts.id',
                },
            },
            branch: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Branch,
                join: {
                    from: 'recurring_journal_entries.branchId',
                    to: 'branches.id',
                },
            },
            trackingCategories: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: RecurringJournalEntryTrackingCategory,
                join: {
                    from: 'recurring_journal_entries.id',
                    to: 'recurring_journal_entry_tracking_categories.recurringJournalEntryId',
                },
            },
        };
    }
}
exports.RecurringJournalEntry = RecurringJournalEntry;
//# sourceMappingURL=RecurringJournalEntry.js.map