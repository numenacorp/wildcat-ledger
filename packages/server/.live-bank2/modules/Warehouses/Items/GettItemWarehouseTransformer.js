"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetItemWarehouseTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetItemWarehouseTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'warehouseId',
                'warehouseName',
                'warehouseCode',
                'quantityOnHandFormatted',
                'availableForSale',
            ];
        };
        this.excludeAttributes = () => {
            return ['warehouse'];
        };
    }
    quantityOnHandFormatted(item) {
        return this.formatNumber(item.quantityOnHand, { money: false });
    }
    availableForSale(item) {
        return item.quantityOnHand;
    }
    warehouseCode(item) {
        return item.warehouse.code;
    }
    warehouseName(item) {
        return item.warehouse.name;
    }
    warehouseId(item) {
        return item.warehouse.id;
    }
}
exports.GetItemWarehouseTransformer = GetItemWarehouseTransformer;
//# sourceMappingURL=GettItemWarehouseTransformer.js.map