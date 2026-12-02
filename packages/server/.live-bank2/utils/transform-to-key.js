"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformToMap = void 0;
const transformToMap = (objects, key) => {
    const map = new Map();
    objects.forEach((object) => {
        map.set(object[key], object);
    });
    return map;
};
exports.transformToMap = transformToMap;
//# sourceMappingURL=transform-to-key.js.map