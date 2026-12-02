"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AttachmentTransformer = void 0;
const Transformer_1 = require("../Transformer/Transformer");
class AttachmentTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.excludeAttributes = () => {
            return ['id', 'createdAt'];
        };
        this.includeAttributes = () => {
            return [];
        };
    }
}
exports.AttachmentTransformer = AttachmentTransformer;
//# sourceMappingURL=Attachment.transformer.js.map