"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportFileMetaTransformer = void 0;
const Transformer_1 = require("../Transformer/Transformer");
class ImportFileMetaTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['map'];
        };
        this.excludeAttributes = () => {
            return ['id', 'filename', 'columns', 'mappingParsed', 'mapping'];
        };
    }
    map(importFile) {
        return importFile.mappingParsed;
    }
}
exports.ImportFileMetaTransformer = ImportFileMetaTransformer;
//# sourceMappingURL=ImportFileMetaTransformer.js.map