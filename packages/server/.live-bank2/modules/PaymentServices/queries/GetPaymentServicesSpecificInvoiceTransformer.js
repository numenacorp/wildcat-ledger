"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPaymentServicesSpecificInvoiceTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetPaymentServicesSpecificInvoiceTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.excludeAttributes = () => {
            return ['accountId'];
        };
        this.includeAttributes = () => {
            return ['serviceFormatted'];
        };
    }
    serviceFormatted(_method) {
        return 'Stripe';
    }
}
exports.GetPaymentServicesSpecificInvoiceTransformer = GetPaymentServicesSpecificInvoiceTransformer;
//# sourceMappingURL=GetPaymentServicesSpecificInvoiceTransformer.js.map