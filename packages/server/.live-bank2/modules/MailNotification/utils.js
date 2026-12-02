"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mergeAndValidateMailOptions = void 0;
exports.parseMailOptions = parseMailOptions;
exports.validateRequiredMailOptions = validateRequiredMailOptions;
const lodash_1 = require("lodash");
const constants_1 = require("./constants");
const ServiceError_1 = require("../Items/ServiceError");
function parseMailOptions(mailOptions, overridedOptions) {
    const mergedMessageOptions = {
        ...mailOptions,
        ...overridedOptions,
    };
    const parsedMessageOptions = {
        ...mergedMessageOptions,
        from: mergedMessageOptions?.from
            ? (0, lodash_1.castArray)(mergedMessageOptions?.from)
            : [],
        to: mergedMessageOptions?.to ? (0, lodash_1.castArray)(mergedMessageOptions?.to) : [],
        cc: mergedMessageOptions?.cc ? (0, lodash_1.castArray)(mergedMessageOptions?.cc) : [],
        bcc: mergedMessageOptions?.bcc ? (0, lodash_1.castArray)(mergedMessageOptions?.bcc) : [],
    };
    return parsedMessageOptions;
}
function validateRequiredMailOptions(mailOptions) {
    if ((0, lodash_1.isEmpty)(mailOptions.from)) {
        throw new ServiceError_1.ServiceError(constants_1.ERRORS.MAIL_FROM_NOT_FOUND);
    }
    if ((0, lodash_1.isEmpty)(mailOptions.to)) {
        throw new ServiceError_1.ServiceError(constants_1.ERRORS.MAIL_TO_NOT_FOUND);
    }
    if ((0, lodash_1.isEmpty)(mailOptions.subject)) {
        throw new ServiceError_1.ServiceError(constants_1.ERRORS.MAIL_SUBJECT_NOT_FOUND);
    }
    if ((0, lodash_1.isEmpty)(mailOptions.message)) {
        throw new ServiceError_1.ServiceError(constants_1.ERRORS.MAIL_BODY_NOT_FOUND);
    }
}
const mergeAndValidateMailOptions = (mailOptions, overridedOptions) => {
    const parsedMessageOptions = parseMailOptions(mailOptions, overridedOptions);
    validateRequiredMailOptions(parsedMessageOptions);
    return parsedMessageOptions;
};
exports.mergeAndValidateMailOptions = mergeAndValidateMailOptions;
//# sourceMappingURL=utils.js.map