"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentReceivedEntry = void 0;
const Model_1 = require("../../../models/Model");
const objection_1 = require("objection");
class PaymentReceivedEntry extends Model_1.BaseModel {
    static get tableName() {
        return 'payment_receives_entries';
    }
    get timestamps() {
        return [];
    }
    static get relationMappings() {
        const { PaymentReceived } = require('./PaymentReceived');
        const { SaleInvoice } = require('../../SaleInvoices/models/SaleInvoice');
        return {
            payment: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: PaymentReceived,
                join: {
                    from: 'payment_receives_entries.paymentReceiveId',
                    to: 'payment_receives.id',
                },
            },
            invoice: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: SaleInvoice,
                join: {
                    from: 'payment_receives_entries.invoiceId',
                    to: 'sales_invoices.id',
                },
            },
        };
    }
}
exports.PaymentReceivedEntry = PaymentReceivedEntry;
//# sourceMappingURL=PaymentReceivedEntry.js.map