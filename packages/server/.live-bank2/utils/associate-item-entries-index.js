"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assocItemEntriesDefaultIndex = assocItemEntriesDefaultIndex;
const lodash_1 = require("lodash");
function assocItemEntriesDefaultIndex(entries) {
    return entries.map((entry, index) => {
        return {
            index: (0, lodash_1.isUndefined)(entry.index) || (0, lodash_1.isNull)(entry.index)
                ? index + 1
                : entry.index,
            ...entry,
        };
    });
}
//# sourceMappingURL=associate-item-entries-index.js.map