"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.throwBaseCurrencyMutateLocked = throwBaseCurrencyMutateLocked;
exports.throwIfTenantNotExists = throwIfTenantNotExists;
exports.throwIfTenantInitizalized = throwIfTenantInitizalized;
exports.throwIfTenantIsBuilding = throwIfTenantIsBuilding;
const ServiceError_1 = require("../../Items/ServiceError");
const constants_1 = require("./constants");
function throwBaseCurrencyMutateLocked() {
    throw new ServiceError_1.ServiceError(constants_1.ERRORS.BASE_CURRENCY_MUTATE_LOCKED);
}
function throwIfTenantNotExists(tenant) {
    if (!tenant) {
        throw new ServiceError_1.ServiceError(constants_1.ERRORS.TENANT_NOT_FOUND);
    }
}
function throwIfTenantInitizalized(tenant) {
    if (tenant.builtAt) {
        throw new ServiceError_1.ServiceError(constants_1.ERRORS.TENANT_ALREADY_BUILT);
    }
}
function throwIfTenantIsBuilding(tenant) {
    if (tenant.buildJobId) {
        throw new ServiceError_1.ServiceError(constants_1.ERRORS.TENANT_IS_BUILDING);
    }
}
//# sourceMappingURL=_utils.js.map