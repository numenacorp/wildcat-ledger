"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tableMapper = tableMapper;
exports.tableRowMapper = tableRowMapper;
const lodash_1 = require("lodash");
function tableMapper(data, columns, rowsMeta) {
    return data.map((object) => tableRowMapper(object, columns, rowsMeta));
}
function getAccessor(object, accessor) {
    return typeof accessor === 'function'
        ? accessor(object)
        : (0, lodash_1.get)(object, accessor);
}
function tableRowMapper(object, columns, rowMeta) {
    const cells = columns.map((column) => ({
        key: column.key,
        value: column.value
            ? column.value
            : getAccessor(object, column.accessor) || '',
    }));
    return {
        cells,
        ...rowMeta,
    };
}
//# sourceMappingURL=Table.utils.js.map