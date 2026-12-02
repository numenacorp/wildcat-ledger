"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarehouseTransferItemTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class WarehouseTransferItemTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['formattedQuantity', 'formattedCost', 'formattedTotal'];
        };
        this.formattedTotal = (entry) => {
            return this.formatMoney(entry.total);
        };
        this.formattedQuantity = (entry) => {
            return this.formatNumber(entry.quantity);
        };
        this.formattedCost = (entry) => {
            return this.formatMoney(entry.cost);
        };
    }
}
exports.WarehouseTransferItemTransformer = WarehouseTransferItemTransformer;
//# sourceMappingURL=WarehouseTransferItemTransformer.js.map