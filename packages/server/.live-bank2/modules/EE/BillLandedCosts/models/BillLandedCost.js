"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillLandedCost = void 0;
const objection_1 = require("objection");
const lodash_1 = require("lodash");
const Model_1 = require("../../../../models/Model");
class BillLandedCost extends Model_1.BaseModel {
    static get tableName() {
        return 'bill_located_costs';
    }
    get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return ['localAmount', 'allocationMethodFormatted'];
    }
    get localAmount() {
        return this.amount * this.exchangeRate;
    }
    get allocationMethodFormatted() {
        const allocationMethod = (0, lodash_1.lowerCase)(this.allocationMethod);
        const keyLabelsPairs = {
            value: 'bill.allocation_method.value',
            quantity: 'bill.allocation_method.quantity',
        };
        return keyLabelsPairs[allocationMethod] || '';
    }
    static get relationMappings() {
        const { BillLandedCostEntry } = require('./BillLandedCostEntry');
        const { Bill } = require('../../../Bills/models/Bill');
        const { ItemEntry, } = require('../../../TransactionItemEntry/models/ItemEntry');
        const { ExpenseCategory, } = require('../../../Expenses/models/ExpenseCategory.model');
        return {
            bill: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Bill,
                join: {
                    from: 'bill_located_costs.billId',
                    to: 'bills.id',
                },
            },
            allocateEntries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: BillLandedCostEntry,
                join: {
                    from: 'bill_located_costs.id',
                    to: 'bill_located_cost_entries.billLocatedCostId',
                },
            },
            allocatedFromBillEntry: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: ItemEntry,
                join: {
                    from: 'bill_located_costs.fromTransactionEntryId',
                    to: 'items_entries.id',
                },
            },
            allocatedFromExpenseEntry: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: ExpenseCategory,
                join: {
                    from: 'bill_located_costs.fromTransactionEntryId',
                    to: 'expense_transaction_categories.id',
                },
            },
        };
    }
}
exports.BillLandedCost = BillLandedCost;
//# sourceMappingURL=BillLandedCost.js.map