"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryAdjustmentTransformer = void 0;
const Transformer_1 = require("../Transformer/Transformer");
class InventoryAdjustmentTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['formattedType'];
        };
    }
    formattedType(inventoryAdjustment) {
        const types = {
            increment: 'inventory_adjustment.increment',
            decrement: 'inventory_adjustment.decrement',
        };
        return this.context.i18n.t(types[inventoryAdjustment.type] || '');
    }
}
exports.InventoryAdjustmentTransformer = InventoryAdjustmentTransformer;
//# sourceMappingURL=InventoryAdjustmentTransformer.js.map