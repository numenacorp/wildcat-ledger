"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RefundVendorCreditTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class RefundVendorCreditTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['formattedAmount', 'formattedDate'];
        };
        this.formattedAmount = (item) => {
            return this.formatNumber(item.amount, {
                currencyCode: item.currencyCode,
            });
        };
        this.formattedDate = (item) => {
            return this.formatDate(item.date);
        };
    }
}
exports.RefundVendorCreditTransformer = RefundVendorCreditTransformer;
//# sourceMappingURL=RefundVendorCreditTransformer.js.map