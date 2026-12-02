"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nestedArrayToFlatten = void 0;
const lodash_1 = require("lodash");
const nestedArrayToFlatten = (collection, property = 'children', parseItem = (a, _level) => a, level = 1) => {
    const parseObject = (obj) => parseItem({
        ...(0, lodash_1.omit)(obj, [property]),
    }, level);
    return collection.reduce((items, currentValue, _index) => {
        let localItems = [...items];
        const parsedItem = parseObject(currentValue);
        localItems.push(parsedItem);
        if (Array.isArray(currentValue[property])) {
            const flattenArray = (0, exports.nestedArrayToFlatten)(currentValue[property], property, parseItem, level + 1);
            localItems = (0, lodash_1.concat)(localItems, flattenArray);
        }
        return localItems;
    }, []);
};
exports.nestedArrayToFlatten = nestedArrayToFlatten;
//# sourceMappingURL=nested-array-to-flatten.js.map