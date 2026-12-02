"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.castCommaListEnvVarToArray = void 0;
const lodash_1 = require("lodash");
const castCommaListEnvVarToArray = (envVar) => {
    return envVar ? envVar?.split(',')?.map(lodash_1.trim) : [];
};
exports.castCommaListEnvVarToArray = castCommaListEnvVarToArray;
//# sourceMappingURL=cast-comma-list-envvar-Array.js.map