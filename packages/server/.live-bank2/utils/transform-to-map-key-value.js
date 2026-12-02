"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformToMapKeyValue = void 0;
const transformToMapKeyValue = (collection, key) => {
    return new Map(collection.map((item) => [item[key], item]));
};
exports.transformToMapKeyValue = transformToMapKeyValue;
//# sourceMappingURL=transform-to-map-key-value.js.map