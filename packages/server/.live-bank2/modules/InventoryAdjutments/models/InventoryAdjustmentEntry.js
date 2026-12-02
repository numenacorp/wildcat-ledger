"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryAdjustmentEntry = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
class InventoryAdjustmentEntry extends Model_1.BaseModel {
    static get tableName() {
        return 'inventory_adjustments_entries';
    }
    get timestamps() {
        return [];
    }
    static get relationMappings() {
        const { InventoryAdjustment } = require('./InventoryAdjustment');
        const { Item } = require('../../Items/models/Item');
        return {
            inventoryAdjustment: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: InventoryAdjustment,
                join: {
                    from: 'inventory_adjustments_entries.adjustmentId',
                    to: 'inventory_adjustments.id',
                },
            },
            item: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Item,
                join: {
                    from: 'inventory_adjustments_entries.itemId',
                    to: 'items.id',
                },
            },
        };
    }
}
exports.InventoryAdjustmentEntry = InventoryAdjustmentEntry;
//# sourceMappingURL=InventoryAdjustmentEntry.js.map