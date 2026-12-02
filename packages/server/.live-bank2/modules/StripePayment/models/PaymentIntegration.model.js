"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentIntegration = void 0;
const Model_1 = require("../../../models/Model");
class PaymentIntegration extends Model_1.BaseModel {
    static get tableName() {
        return 'payment_integrations';
    }
    static get idColumn() {
        return 'id';
    }
    static get virtualAttributes() {
        return ['fullEnabled'];
    }
    static get jsonAttributes() {
        return ['options'];
    }
    get fullEnabled() {
        return this.paymentEnabled && this.payoutEnabled;
    }
    static get modifiers() {
        return {
            fullEnabled(query) {
                query.where('paymentEnabled', true).andWhere('payoutEnabled', true);
            },
        };
    }
    static get jsonSchema() {
        return {
            type: 'object',
            required: ['name', 'service'],
            properties: {
                id: { type: 'integer' },
                service: { type: 'string' },
                paymentEnabled: { type: 'boolean' },
                payoutEnabled: { type: 'boolean' },
                accountId: { type: 'string' },
                options: {
                    type: 'object',
                    properties: {
                        bankAccountId: { type: 'number' },
                        clearingAccountId: { type: 'number' },
                    },
                },
                createdAt: { type: 'string', format: 'date-time' },
                updatedAt: { type: 'string', format: 'date-time' },
            },
        };
    }
}
exports.PaymentIntegration = PaymentIntegration;
//# sourceMappingURL=PaymentIntegration.model.js.map