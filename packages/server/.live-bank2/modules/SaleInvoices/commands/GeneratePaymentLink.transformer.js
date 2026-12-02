"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeneratePaymentLinkTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
const constants_1 = require("../constants");
class GeneratePaymentLinkTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.excludeAttributes = () => {
            return ['linkId'];
        };
        this.includeAttributes = () => {
            return ['link'];
        };
    }
    link(link) {
        return constants_1.PUBLIC_PAYMENT_LINK?.replace('{BASE_URL}', this.options.baseUrl).replace('{PAYMENT_LINK_ID}', link.linkId);
    }
}
exports.GeneratePaymentLinkTransformer = GeneratePaymentLinkTransformer;
//# sourceMappingURL=GeneratePaymentLink.transformer.js.map