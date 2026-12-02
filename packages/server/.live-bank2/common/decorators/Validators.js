"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToNumber = ToNumber;
exports.IsOptional = IsOptional;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
function ToNumber() {
    return (0, class_transformer_1.Transform)(({ value, key: _key }) => {
        const defaultValue = null;
        if (typeof value === 'number') {
            return value;
        }
        if (value === '' || value === null || value === undefined) {
            return defaultValue;
        }
        const parsed = Number(value);
        return !isNaN(parsed) ? parsed : value;
    });
}
function IsOptional(validationOptions) {
    return (0, class_validator_1.ValidateIf)((_obj, value) => {
        return value !== null && value !== undefined && value !== '';
    }, validationOptions);
}
//# sourceMappingURL=Validators.js.map