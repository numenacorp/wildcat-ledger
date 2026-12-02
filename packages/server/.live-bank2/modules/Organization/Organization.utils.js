"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.transformBuildDto = void 0;
const lodash_1 = require("lodash");
const transformBuildDto = (buildDTO) => {
    return {
        ...buildDTO,
        dateFormat: (0, lodash_1.defaultTo)(buildDTO.dateFormat, 'DD MMM YYYY'),
    };
};
exports.transformBuildDto = transformBuildDto;
//# sourceMappingURL=Organization.utils.js.map