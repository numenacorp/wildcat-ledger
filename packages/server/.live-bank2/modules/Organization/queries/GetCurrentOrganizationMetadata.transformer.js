"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetCurrentOrganizationMetadataTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetCurrentOrganizationMetadataTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['logoUri'];
        };
        this.logoUri = (_metadata) => {
            return this.options?.logoUri ?? null;
        };
    }
}
exports.GetCurrentOrganizationMetadataTransformer = GetCurrentOrganizationMetadataTransformer;
//# sourceMappingURL=GetCurrentOrganizationMetadata.transformer.js.map