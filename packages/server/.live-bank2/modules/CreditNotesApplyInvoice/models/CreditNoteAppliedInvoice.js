"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditNoteAppliedInvoice = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class CreditNoteAppliedInvoice extends Model_1.BaseModel {
    static get tableName() {
        return 'credit_note_applied_invoice';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get relationMappings() {
        const { SaleInvoice } = require('../../SaleInvoices/models/SaleInvoice');
        const { CreditNote } = require('../../CreditNotes/models/CreditNote');
        return {
            saleInvoice: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: SaleInvoice,
                join: {
                    from: 'credit_note_applied_invoice.invoiceId',
                    to: 'sales_invoices.id',
                },
            },
            creditNote: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: CreditNote,
                join: {
                    from: 'credit_note_applied_invoice.creditNoteId',
                    to: 'credit_notes.id',
                },
            },
        };
    }
}
exports.CreditNoteAppliedInvoice = CreditNoteAppliedInvoice;
//# sourceMappingURL=CreditNoteAppliedInvoice.js.map