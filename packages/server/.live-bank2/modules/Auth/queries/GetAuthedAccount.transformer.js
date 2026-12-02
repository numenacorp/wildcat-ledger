"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAuthedAccountTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetAuthedAccountTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'firstName',
                'lastName',
                'email',
                'active',
                'language',
                'tenantId',
                'verified',
            ];
        };
        this.excludeAttributes = () => {
            return ['password', 'verifyToken'];
        };
    }
}
exports.GetAuthedAccountTransformer = GetAuthedAccountTransformer;
//# sourceMappingURL=GetAuthedAccount.transformer.js.map