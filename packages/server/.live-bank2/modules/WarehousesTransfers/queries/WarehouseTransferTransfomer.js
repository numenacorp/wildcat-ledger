"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarehouseTransferTransformer = void 0;
const WarehouseTransferItemTransformer_1 = require("./WarehouseTransferItemTransformer");
const Transformer_1 = require("../../Transformer/Transformer");
class WarehouseTransferTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['formattedDate', 'entries'];
        };
        this.formattedDate = (transfer) => {
            return this.formatDate(transfer.date);
        };
        this.entries = (transfer) => {
            return this.item(transfer.entries, new WarehouseTransferItemTransformer_1.WarehouseTransferItemTransformer());
        };
    }
}
exports.WarehouseTransferTransformer = WarehouseTransferTransformer;
//# sourceMappingURL=WarehouseTransferTransfomer.js.map