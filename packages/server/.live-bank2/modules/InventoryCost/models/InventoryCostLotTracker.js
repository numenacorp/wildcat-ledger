"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryCostLotTracker = void 0;
const objection_1 = require("objection");
const lodash_1 = require("lodash");
const moment = require("moment");
const Model_1 = require("../../../models/Model");
class InventoryCostLotTracker extends Model_1.BaseModel {
    static get tableName() {
        return 'inventory_cost_lot_tracker';
    }
    static get timestamps() {
        return [];
    }
    static get modifiers() {
        return {
            groupedEntriesCost(query) {
                query.select(['date', 'item_id', 'transaction_id', 'transaction_type']);
                query.sum('cost as cost');
                query.groupBy('transaction_id');
                query.groupBy('transaction_type');
                query.groupBy('date');
                query.groupBy('item_id');
            },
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
            filterByBranches(query, branchesIds) {
                const formattedBranchesIds = (0, lodash_1.castArray)(branchesIds);
                query.whereIn('branchId', formattedBranchesIds);
            },
            filterByWarehouses(query, branchesIds) {
                const formattedWarehousesIds = (0, lodash_1.castArray)(branchesIds);
                query.whereIn('warehouseId', formattedWarehousesIds);
            },
        };
    }
    static get relationMappings() {
        const { Item } = require('../../Items/models/Item');
        const { SaleInvoice } = require('../../SaleInvoices/models/SaleInvoice');
        const { ItemEntry, } = require('../../TransactionItemEntry/models/ItemEntry');
        const { SaleReceipt } = require('../../SaleReceipts/models/SaleReceipt');
        return {
            item: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Item,
                join: {
                    from: 'inventory_cost_lot_tracker.itemId',
                    to: 'items.id',
                },
            },
            invoice: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: SaleInvoice,
                join: {
                    from: 'inventory_cost_lot_tracker.transactionId',
                    to: 'sales_invoices.id',
                },
            },
            itemEntry: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: ItemEntry,
                join: {
                    from: 'inventory_cost_lot_tracker.entryId',
                    to: 'items_entries.id',
                },
            },
            receipt: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: SaleReceipt,
                join: {
                    from: 'inventory_cost_lot_tracker.transactionId',
                    to: 'sales_receipts.id',
                },
            },
        };
    }
}
exports.InventoryCostLotTracker = InventoryCostLotTracker;
//# sourceMappingURL=InventoryCostLotTracker.js.map