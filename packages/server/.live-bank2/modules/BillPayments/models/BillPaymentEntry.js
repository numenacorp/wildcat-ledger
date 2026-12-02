"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillPaymentEntry = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class BillPaymentEntry extends Model_1.BaseModel {
    static get tableName() {
        return 'bills_payments_entries';
    }
    get timestamps() {
        return [];
    }
    static get relationMappings() {
        const { Bill } = require('../../Bills/models/Bill');
        const { BillPayment } = require('../../BillPayments/models/BillPayment');
        return {
            payment: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: BillPayment,
                join: {
                    from: 'bills_payments_entries.billPaymentId',
                    to: 'bills_payments.id',
                },
            },
            bill: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Bill,
                join: {
                    from: 'bills_payments_entries.billId',
                    to: 'bills.id',
                },
            },
        };
    }
}
exports.BillPaymentEntry = BillPaymentEntry;
//# sourceMappingURL=BillPaymentEntry.js.map