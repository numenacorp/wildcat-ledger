"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateLinkModelEntryExists = exports.validateLinkModelExists = void 0;
const ServiceError_1 = require("../Items/ServiceError");
const constants_1 = require("./constants");
const validateLinkModelExists = (LinkModel) => {
    if (!LinkModel) {
        throw new ServiceError_1.ServiceError(constants_1.ERRORS.DOCUMENT_LINK_REF_INVALID);
    }
};
exports.validateLinkModelExists = validateLinkModelExists;
const validateLinkModelEntryExists = (foundLinkModel) => {
    if (!foundLinkModel) {
        throw new ServiceError_1.ServiceError(constants_1.ERRORS.DOCUMENT_LINK_ID_INVALID);
    }
};
exports.validateLinkModelEntryExists = validateLinkModelEntryExists;
//# sourceMappingURL=_utils.js.map