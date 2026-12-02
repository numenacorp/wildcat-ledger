"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefundCreditNote = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class RefundCreditNote extends Model_1.BaseModel {
    static get tableName() {
        return 'refund_credit_note_transactions';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get relationMappings() {
        const { Account } = require('../../Accounts/models/Account.model');
        const { CreditNote } = require('../../CreditNotes/models/CreditNote');
        return {
            fromAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'refund_credit_note_transactions.fromAccountId',
                    to: 'accounts.id',
                },
            },
            creditNote: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: CreditNote,
                join: {
                    from: 'refund_credit_note_transactions.creditNoteId',
                    to: 'credit_notes.id',
                },
            },
        };
    }
}
exports.RefundCreditNote = RefundCreditNote;
//# sourceMappingURL=RefundCreditNote.js.map