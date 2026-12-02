"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseBoolean = void 0;
const lodash_1 = require("lodash");
const booleanValuesRepresentingTrue = ['true', '1'];
const booleanValuesRepresentingFalse = ['false', '0'];
const normalizeValue = (value) => value?.toString().trim().toLowerCase();
const booleanValues = [
    ...booleanValuesRepresentingTrue,
    ...booleanValuesRepresentingFalse,
].map((value) => normalizeValue(value));
const parseBoolean = (value, defaultValue) => {
    if (typeof value === 'boolean') {
        return value;
    }
    const normalizedValue = normalizeValue(value);
    if ((0, lodash_1.isEmpty)(value) || booleanValues.indexOf(normalizedValue) === -1) {
        return defaultValue;
    }
    return booleanValuesRepresentingTrue.indexOf(normalizedValue) !== -1;
};
exports.parseBoolean = parseBoolean;
//# sourceMappingURL=parse-boolean.js.map