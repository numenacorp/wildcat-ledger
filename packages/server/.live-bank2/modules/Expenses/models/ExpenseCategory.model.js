"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpenseCategory = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class ExpenseCategory extends Model_1.BaseModel {
    static get tableName() {
        return 'expense_transaction_categories';
    }
    static get virtualAttributes() {
        return ['unallocatedCostAmount'];
    }
    get unallocatedCostAmount() {
        return Math.max(this.amount - this.allocatedCostAmount, 0);
    }
    static get relationMappings() {
        const { Account } = require('../../Accounts/models/Account.model');
        return {
            expenseAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'expense_transaction_categories.expenseAccountId',
                    to: 'accounts.id',
                },
            },
        };
    }
}
exports.ExpenseCategory = ExpenseCategory;
//# sourceMappingURL=ExpenseCategory.model.js.map