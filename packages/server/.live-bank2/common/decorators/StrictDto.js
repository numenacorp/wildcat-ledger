"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isStrictDto = exports.StrictDto = void 0;
require("reflect-metadata");
const STRICT_DTO_METADATA = 'dto:strict';
const StrictDto = () => (target) => {
    Reflect.defineMetadata(STRICT_DTO_METADATA, true, target);
};
exports.StrictDto = StrictDto;
const isStrictDto = (metatype) => typeof metatype === 'function' &&
    Reflect.getMetadata(STRICT_DTO_METADATA, metatype) === true;
exports.isStrictDto = isStrictDto;
//# sourceMappingURL=StrictDto.js.map