"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarehouseTransferEntry = void 0;
const objection_1 = require("objection");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
class WarehouseTransferEntry extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'warehouses_transfers_entries';
    }
    get timestamps() {
        return [];
    }
    static get virtualAttributes() {
        return ['total'];
    }
    get total() {
        return this.cost * this.quantity;
    }
    static get relationMappings() {
        const { Item } = require('../../Items/models/Item');
        return {
            item: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Item,
                join: {
                    from: 'warehouses_transfers_entries.itemId',
                    to: 'items.id',
                },
            },
        };
    }
}
exports.WarehouseTransferEntry = WarehouseTransferEntry;
//# sourceMappingURL=WarehouseTransferEntry.js.map