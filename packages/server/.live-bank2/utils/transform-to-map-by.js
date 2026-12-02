"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformToMapBy = void 0;
const lodash_1 = require("lodash");
const transformToMapBy = (collection, key) => {
    return new Map(Object.entries((0, lodash_1.groupBy)(collection, key)));
};
exports.transformToMapBy = transformToMapBy;
//# sourceMappingURL=transform-to-map-by.js.map