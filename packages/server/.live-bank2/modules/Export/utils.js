"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mapPdfRows = exports.getDataAccessor = exports.flatDataCollections = void 0;
const lodash_1 = require("lodash");
const flatDataCollections = (data, flattenAttr) => {
    return (0, lodash_1.flatMap)(data, (item) => item[flattenAttr].map((entry) => ({
        ...item,
        [flattenAttr]: entry,
    })));
};
exports.flatDataCollections = flatDataCollections;
const getDataAccessor = (col) => {
    return col.group ? `${col.group}.${col.accessor}` : col.accessor;
};
exports.getDataAccessor = getDataAccessor;
const mapPdfRows = (columns, data) => {
    return data.map((item) => {
        const cells = columns.map((column) => {
            return {
                key: column.accessor,
                value: (0, lodash_1.get)(item, (0, exports.getDataAccessor)(column)),
            };
        });
        return { cells, classNames: '' };
    });
};
exports.mapPdfRows = mapPdfRows;
//# sourceMappingURL=utils.js.map