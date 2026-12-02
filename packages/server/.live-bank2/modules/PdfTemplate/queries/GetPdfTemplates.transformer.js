"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPdfTemplatesTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetPdfTemplatesTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.excludeAttributes = () => {
            return ['attributes'];
        };
        this.includeAttributes = () => {
            return ['createdAtFormatted', 'resourceFormatted'];
        };
        this.createdAtFormatted = (template) => {
            return this.formatDate(template.createdAt);
        };
        this.resourceFormatted = (_template) => {
        };
    }
}
exports.GetPdfTemplatesTransformer = GetPdfTemplatesTransformer;
//# sourceMappingURL=GetPdfTemplates.transformer.js.map