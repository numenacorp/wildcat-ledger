"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRoleNotPredefined = void 0;
const ServiceError_1 = require("../Items/ServiceError");
const constants_1 = require("./constants");
const validateRoleNotPredefined = (role) => {
    if (role.predefined) {
        throw new ServiceError_1.ServiceError(constants_1.ERRORS.ROLE_PREFINED);
    }
};
exports.validateRoleNotPredefined = validateRoleNotPredefined;
//# sourceMappingURL=Roles.utils.js.map