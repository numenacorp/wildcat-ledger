"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemWarehouseQuantity = void 0;
const Model_1 = require("../../../models/Model");
const objection_1 = require("objection");
class ItemWarehouseQuantity extends Model_1.BaseModel {
    static get tableName() {
        return 'items_warehouses_quantity';
    }
    get timestamps() {
        return [];
    }
    static get relationMappings() {
        const { Item } = require('../../Items/models/Item');
        const { Warehouse } = require('./Warehouse.model');
        return {
            item: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Item,
                join: {
                    from: 'items_warehouses_quantity.itemId',
                    to: 'items.id',
                },
            },
            warehouse: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Warehouse,
                join: {
                    from: 'items_warehouses_quantity.warehouseId',
                    to: 'warehouses.id',
                },
            },
        };
    }
}
exports.ItemWarehouseQuantity = ItemWarehouseQuantity;
//# sourceMappingURL=ItemWarehouseQuantity.js.map