"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionPaymentServiceEntry = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class TransactionPaymentServiceEntry extends Model_1.BaseModel {
    static get tableName() {
        return 'transactions_payment_methods';
    }
    static get jsonSchema() {
        return {
            type: 'object',
            required: ['paymentIntegrationId'],
            properties: {
                id: { type: 'integer' },
                referenceId: { type: 'integer' },
                referenceType: { type: 'string' },
                paymentIntegrationId: { type: 'integer' },
                enable: { type: 'boolean' },
                options: { type: 'object' },
            },
        };
    }
    static get relationMappings() {
        const { PaymentIntegration } = require('./PaymentIntegration.model');
        return {
            paymentIntegration: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: PaymentIntegration,
                join: {
                    from: 'transactions_payment_methods.paymentIntegrationId',
                    to: 'payment_integrations.id',
                },
            },
        };
    }
}
exports.TransactionPaymentServiceEntry = TransactionPaymentServiceEntry;
//# sourceMappingURL=TransactionPaymentServiceEntry.model.js.map