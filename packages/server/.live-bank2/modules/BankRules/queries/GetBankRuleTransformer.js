"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetBankRuleTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetBankRuleTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [];
        };
    }
}
exports.GetBankRuleTransformer = GetBankRuleTransformer;
//# sourceMappingURL=GetBankRuleTransformer.js.map