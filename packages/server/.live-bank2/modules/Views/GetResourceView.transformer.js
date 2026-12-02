"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetResourceViewTransformer = void 0;
const Transformer_1 = require("../Transformer/Transformer");
class GetResourceViewTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['name'];
        };
    }
    name(view) {
        return this.context.i18n.t(view.name);
    }
}
exports.GetResourceViewTransformer = GetResourceViewTransformer;
//# sourceMappingURL=GetResourceView.transformer.js.map