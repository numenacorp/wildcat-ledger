"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatDateFields = void 0;
const moment = require("moment");
const formatDateFields = (inputDTO, fields, format = 'YYYY-MM-DD') => {
    const _inputDTO = { ...inputDTO };
    fields.forEach((field) => {
        if (_inputDTO[field]) {
            _inputDTO[field] = moment(_inputDTO[field]).format(format);
        }
    });
    return _inputDTO;
};
exports.formatDateFields = formatDateFields;
//# sourceMappingURL=format-date-fields.js.map