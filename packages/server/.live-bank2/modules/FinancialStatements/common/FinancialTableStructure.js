"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinancialTableStructure = void 0;
const deepdash_1 = require("../../../utils/deepdash");
const lodash_1 = require("lodash");
class FinancialTableStructure {
}
exports.FinancialTableStructure = FinancialTableStructure;
FinancialTableStructure.flatNestedTree = (obj, options) => {
    const parsedOptions = {
        nestedPrefix: '   ',
        nestedPrefixIndex: 0,
        ...options,
    };
    const { nestedPrefixIndex, nestedPrefix } = parsedOptions;
    return (0, deepdash_1.flatNestedTree)(obj, (item, key, context) => {
        const cells = item.cells.map((cell, index) => {
            return {
                ...cell,
                value: (context.depth > 1 && nestedPrefixIndex === index
                    ? (0, lodash_1.repeat)(nestedPrefix, context.depth)
                    : '') + cell.value,
            };
        });
        return {
            ...item,
            cells,
        };
    }, parsedOptions);
};
//# sourceMappingURL=FinancialTableStructure.js.map