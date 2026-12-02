"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorCreditAppliedBill = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class VendorCreditAppliedBill extends Model_1.BaseModel {
    static get tableName() {
        return 'vendor_credit_applied_bill';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get relationMappings() {
        const { Bill } = require('../../Bills/models/Bill');
        const { VendorCredit } = require('../../VendorCredit/models/VendorCredit');
        return {
            bill: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Bill,
                join: {
                    from: 'vendor_credit_applied_bill.billId',
                    to: 'bills.id',
                },
            },
            vendorCredit: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: VendorCredit,
                join: {
                    from: 'vendor_credit_applied_bill.vendorCreditId',
                    to: 'vendor_credits.id',
                },
            },
        };
    }
}
exports.VendorCreditAppliedBill = VendorCreditAppliedBill;
//# sourceMappingURL=VendorCreditAppliedBill.js.map