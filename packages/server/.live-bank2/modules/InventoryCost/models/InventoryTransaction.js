"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryTransaction = void 0;
const objection_1 = require("objection");
const lodash_1 = require("lodash");
const moment = require("moment");
const utils_1 = require("../../BankingTransactions/utils");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
class InventoryTransaction extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'inventory_transactions';
    }
    static get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    get transcationTypeFormatted() {
        return (0, utils_1.getTransactionTypeLabel)(this.transactionType);
    }
    static get modifiers() {
        return {
            filterDateRange(query, startDate, endDate, type = 'day') {
                const dateFormat = 'YYYY-MM-DD';
                const fromDate = moment(startDate).startOf(type).format(dateFormat);
                const toDate = moment(endDate).endOf(type).format(dateFormat);
                if (startDate) {
                    query.where('date', '>=', fromDate);
                }
                if (endDate) {
                    query.where('date', '<=', toDate);
                }
            },
            itemsTotals(builder) {
                builder.select('itemId');
                builder.sum('rate as rate');
                builder.sum('quantity as quantity');
                builder.select((0, objection_1.raw)('SUM(`QUANTITY` * `RATE`) as COST'));
                builder.groupBy('itemId');
            },
            INDirection(builder) {
                builder.where('direction', 'IN');
            },
            OUTDirection(builder) {
                builder.where('direction', 'OUT');
            },
            filterByBranches(query, branchesIds) {
                const formattedBranchesIds = (0, lodash_1.castArray)(branchesIds);
                query.whereIn('branch_id', formattedBranchesIds);
            },
            filterByWarehouses(query, warehousesIds) {
                const formattedWarehousesIds = (0, lodash_1.castArray)(warehousesIds);
                query.whereIn('warehouse_id', formattedWarehousesIds);
            },
        };
    }
    static get relationMappings() {
        const { Item } = require('../../Items/models/Item');
        const { ItemEntry, } = require('../../TransactionItemEntry/models/ItemEntry');
        const { InventoryTransactionMeta } = require('./InventoryTransactionMeta');
        const { InventoryCostLotTracker } = require('./InventoryCostLotTracker');
        return {
            meta: {
                relation: objection_1.Model.HasOneRelation,
                modelClass: InventoryTransactionMeta,
                join: {
                    from: 'inventory_transactions.id',
                    to: 'inventory_transaction_meta.inventoryTransactionId',
                },
            },
            itemCostAggregated: {
                relation: objection_1.Model.HasOneRelation,
                modelClass: InventoryCostLotTracker,
                join: {
                    from: 'inventory_transactions.itemId',
                    to: 'inventory_cost_lot_tracker.itemId',
                },
                filter(query) {
                    query.select('itemId');
                    query.sum('cost as cost');
                    query.sum('quantity as quantity');
                    query.groupBy('itemId');
                },
            },
            costLotAggregated: {
                relation: objection_1.Model.HasOneRelation,
                modelClass: InventoryCostLotTracker,
                join: {
                    from: 'inventory_transactions.id',
                    to: 'inventory_cost_lot_tracker.inventoryTransactionId',
                },
                filter(query) {
                    query.sum('cost as cost');
                    query.sum('quantity as quantity');
                    query.groupBy('inventoryTransactionId');
                },
            },
            item: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Item,
                join: {
                    from: 'inventory_transactions.itemId',
                    to: 'items.id',
                },
            },
            itemEntry: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: ItemEntry,
                join: {
                    from: 'inventory_transactions.entryId',
                    to: 'items_entries.id',
                },
            },
        };
    }
}
exports.InventoryTransaction = InventoryTransaction;
//# sourceMappingURL=InventoryTransaction.js.map