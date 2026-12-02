"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isBlank = void 0;
const _ = require("lodash");
const isBlank = (value) => {
    return (_.isEmpty(value) && !_.isNumber(value)) || _.isNaN(value);
};
exports.isBlank = isBlank;
//# sourceMappingURL=is-blank.js.map