"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizeModelName = void 0;
const lodash_1 = require("lodash");
const sanitizeModelName = (modelName) => {
    return (0, lodash_1.upperFirst)((0, lodash_1.camelCase)(modelName));
};
exports.sanitizeModelName = sanitizeModelName;
//# sourceMappingURL=sanitize-model-name.js.map