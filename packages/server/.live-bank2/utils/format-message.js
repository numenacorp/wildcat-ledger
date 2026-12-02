"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatMessage = void 0;
const lodash_1 = require("lodash");
const formatMessage = (message, args) => {
    let formattedMessage = message;
    Object.keys(args).forEach((key) => {
        const variable = `{${key}}`;
        const value = (0, lodash_1.defaultTo)(args[key], '');
        formattedMessage = formattedMessage.replace(new RegExp(variable, 'g'), value);
    });
    return formattedMessage;
};
exports.formatMessage = formatMessage;
//# sourceMappingURL=format-message.js.map