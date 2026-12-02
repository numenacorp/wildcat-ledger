"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemTransformer = void 0;
const Transformer_1 = require("../Transformer/Transformer");
class ItemTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.excludeAttributes = () => {
            return ['reorderPointNotified'];
        };
        this.includeAttributes = () => {
            return [
                'typeFormatted',
                'sellPriceFormatted',
                'costPriceFormatted',
                'itemWarehouses',
            ];
        };
    }
    typeFormatted(item) {
        return this.context.i18n.t(`item.field.type.${item.type}`);
    }
    sellPriceFormatted(item) {
        return this.formatNumber(item.sellPrice, {
            currencyCode: this.context.organization.baseCurrency,
        });
    }
    costPriceFormatted(item) {
        return this.formatNumber(item.costPrice, {
            currencyCode: this.context.organization.baseCurrency,
        });
    }
}
exports.ItemTransformer = ItemTransformer;
//# sourceMappingURL=Item.transformer.js.map