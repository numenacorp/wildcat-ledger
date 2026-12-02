"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillLandedCostEntry = void 0;
const Model_1 = require("../../../../models/Model");
const objection_1 = require("objection");
class BillLandedCostEntry extends Model_1.BaseModel {
    static get tableName() {
        return 'bill_located_cost_entries';
    }
    get timestamps() {
        return [];
    }
    static get relationMappings() {
        const { ItemEntry, } = require('../../../TransactionItemEntry/models/ItemEntry');
        return {
            itemEntry: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: ItemEntry,
                join: {
                    from: 'bill_located_cost_entries.entryId',
                    to: 'items_entries.id',
                },
                filter(builder) {
                    builder.where('reference_type', 'Bill');
                },
            },
        };
    }
}
exports.BillLandedCostEntry = BillLandedCostEntry;
//# sourceMappingURL=BillLandedCostEntry.js.map