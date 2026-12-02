"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resourceToModelName = void 0;
const lodash_1 = require("lodash");
const pluralize = require("pluralize");
const resourceToModelName = (resourceName) => {
    return (0, lodash_1.upperFirst)((0, lodash_1.camelCase)(pluralize.singular(resourceName)));
};
exports.resourceToModelName = resourceToModelName;
//# sourceMappingURL=_utils.js.map