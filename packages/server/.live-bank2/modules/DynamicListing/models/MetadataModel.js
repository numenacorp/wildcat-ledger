"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetadataModelMixin = void 0;
const lodash_1 = require("lodash");
const defaultModelMeta = {
    fields: {},
    fields2: {},
};
const MetadataModelMixin = (Model) => class ModelSettings extends Model {
    static get meta() {
        throw new Error('');
    }
    static get parsedMeta() {
        return {
            ...defaultModelMeta,
            ...this.meta,
        };
    }
    static getField(key, attribute) {
        const field = (0, lodash_1.get)(this.meta.fields, key);
        return attribute ? (0, lodash_1.get)(field, attribute) : field;
    }
    static getMeta(key) {
        return key ? (0, lodash_1.get)(this.parsedMeta, key) : this.parsedMeta;
    }
    static get fields() {
        return this.getMeta('fields');
    }
    static get defaultSort() {
        return this.getMeta('defaultSort');
    }
    static get defaultFilterField() {
        return this.getMeta('defaultFilterField');
    }
};
exports.MetadataModelMixin = MetadataModelMixin;
//# sourceMappingURL=MetadataModel.js.map