"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaxRateTransaction = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class TaxRateTransaction extends Model_1.BaseModel {
    static get tableName() {
        return 'tax_rate_transactions';
    }
    get timestamps() {
        return [];
    }
    static get virtualAttributes() {
        return [];
    }
    static get modifiers() {
        return {};
    }
    static get relationMappings() {
        const { TaxRateModel } = require('./TaxRate.model');
        return {
            taxRate: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: TaxRateModel,
                join: {
                    from: 'tax_rate_transactions.taxRateId',
                    to: 'tax_rates.id',
                },
            },
        };
    }
}
exports.TaxRateTransaction = TaxRateTransaction;
//# sourceMappingURL=TaxRateTransaction.model.js.map