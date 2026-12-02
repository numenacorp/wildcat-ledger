"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetCurrentOrganizationTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
const GetCurrentOrganizationMetadata_transformer_1 = require("./GetCurrentOrganizationMetadata.transformer");
class GetCurrentOrganizationTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.transform = (tenant) => {
            const metadataTransformer = new GetCurrentOrganizationMetadata_transformer_1.GetCurrentOrganizationMetadataTransformer();
            const transformedMetadata = this.item(tenant.metadata, metadataTransformer, {
                logoUri: this.options?.logoUri,
            });
            return {
                ...tenant,
                metadata: transformedMetadata,
            };
        };
    }
}
exports.GetCurrentOrganizationTransformer = GetCurrentOrganizationTransformer;
//# sourceMappingURL=GetCurrentOrganization.transformer.js.map