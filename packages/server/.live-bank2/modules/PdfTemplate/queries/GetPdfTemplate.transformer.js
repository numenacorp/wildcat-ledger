"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPdfTemplateTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetPdfTemplateTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'createdAtFormatted',
                'resourceFormatted',
                'attributes',
                'companyLogoUri',
            ];
        };
        this.createdAtFormatted = (template) => {
            return this.formatDate(template.createdAt);
        };
        this.resourceFormatted = (_template) => {
        };
        this.companyLogoUri = (template) => {
            return template.companyLogoUri;
        };
        this.attributes = (template) => {
            return this.item(template.attributes, new GetPdfTemplateAttributesTransformer());
        };
    }
}
exports.GetPdfTemplateTransformer = GetPdfTemplateTransformer;
class GetPdfTemplateAttributesTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [];
        };
    }
}
//# sourceMappingURL=GetPdfTemplate.transformer.js.map