"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrencyTransformer = void 0;
const Transformer_1 = require("../Transformer/Transformer");
class CurrencyTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['isBaseCurrency'];
        };
    }
    isBaseCurrency(currency) {
        return this.context.organization.baseCurrency === currency.currencyCode;
    }
}
exports.CurrencyTransformer = CurrencyTransformer;
//# sourceMappingURL=Currency.transformer.js.map