"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemEntryTransformer = void 0;
const Transformer_1 = require("../Transformer/Transformer");
class ItemEntryTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'quantityFormatted',
                'rateFormatted',
                'discountFormatted',
                'totalFormatted',
            ];
        };
        this.quantityFormatted = (entry) => {
            return this.formatNumber(entry.quantity, { money: false });
        };
        this.rateFormatted = (entry) => {
            return this.formatNumber(entry.rate, {
                currencyCode: this.context.currencyCode,
                money: false,
            });
        };
        this.discountFormatted = (entry) => {
            return this.formatNumber(entry.discountAmount, {
                currencyCode: this.context.currencyCode,
                excerptZero: true,
            });
        };
        this.totalFormatted = (entry) => {
            return this.formatNumber(entry.total, {
                currencyCode: this.context.currencyCode,
                money: false,
            });
        };
    }
}
exports.ItemEntryTransformer = ItemEntryTransformer;
//# sourceMappingURL=ItemEntry.transformer.js.map