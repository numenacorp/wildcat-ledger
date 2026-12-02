"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaxRateTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class TaxRateTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['nameFormatted', 'rateFormatted'];
        };
        this.rateFormatted = (taxRate) => {
            return `${taxRate.rate}%`;
        };
        this.nameFormatted = (taxRate) => {
            return `${taxRate.name} [${taxRate.rate}%]`;
        };
    }
}
exports.TaxRateTransformer = TaxRateTransformer;
//# sourceMappingURL=TaxRate.transformer.js.map