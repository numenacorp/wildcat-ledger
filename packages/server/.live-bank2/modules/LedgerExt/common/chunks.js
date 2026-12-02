"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inChunks = exports.chunks = exports.IN_LIST_MAX = void 0;
exports.IN_LIST_MAX = 5000;
const chunks = (values, size = exports.IN_LIST_MAX) => {
    const runs = [];
    for (let i = 0; i < values.length; i += size) {
        runs.push(values.slice(i, i + size));
    }
    return runs;
};
exports.chunks = chunks;
const inChunks = async (values, query, size = exports.IN_LIST_MAX) => {
    const rows = [];
    for (const run of (0, exports.chunks)(values, size)) {
        rows.push(...(await query(run)));
    }
    return rows;
};
exports.inChunks = inChunks;
//# sourceMappingURL=chunks.js.map