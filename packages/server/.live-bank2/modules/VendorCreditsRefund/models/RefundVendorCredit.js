"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefundVendorCredit = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class RefundVendorCredit extends Model_1.BaseModel {
    static get tableName() {
        return 'refund_vendor_credit_transactions';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get relationMappings() {
        const { VendorCredit } = require('../../VendorCredit/models/VendorCredit');
        const { Account } = require('../../Accounts/models/Account.model');
        return {
            depositAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'refund_vendor_credit_transactions.depositAccountId',
                    to: 'accounts.id',
                },
            },
            vendorCredit: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: VendorCredit,
                join: {
                    from: 'refund_vendor_credit_transactions.vendorCreditId',
                    to: 'vendor_credits.id',
                },
            },
        };
    }
}
exports.RefundVendorCredit = RefundVendorCredit;
//# sourceMappingURL=RefundVendorCredit.js.map