"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetApiKeysTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetApiKeysTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['id', 'name', 'token', 'createdAt', 'expiresAt', 'revoked'];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
    }
    token(apiKey) {
        return apiKey.keyPrefix ? `${apiKey.keyPrefix}...` : '';
    }
}
exports.GetApiKeysTransformer = GetApiKeysTransformer;
//# sourceMappingURL=GetApiKeys.transformer.js.map