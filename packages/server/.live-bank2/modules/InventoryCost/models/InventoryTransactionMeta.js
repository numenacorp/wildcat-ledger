"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryTransactionMeta = void 0;
const Model_1 = require("../../../models/Model");
const objection_1 = require("objection");
class InventoryTransactionMeta extends Model_1.BaseModel {
    static get tableName() {
        return 'inventory_transaction_meta';
    }
    get timestamps() {
        return [];
    }
    static get relationMappings() {
        const { InventoryTransaction } = require('./InventoryTransaction');
        return {
            inventoryTransaction: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: InventoryTransaction,
                join: {
                    from: 'inventory_transaction_meta.inventoryTransactionId',
                    to: 'inventory_transactions.inventoryTransactionId',
                },
            },
        };
    }
}
exports.InventoryTransactionMeta = InventoryTransactionMeta;
//# sourceMappingURL=InventoryTransactionMeta.js.map