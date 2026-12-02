"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.throwErrorIfTenantAlreadyInitialized = exports.throwErrorIfTenantNotBuilt = exports.throwErrorIfTenantAlreadySeeded = void 0;
const TenantAlreadyInitialized_1 = require("./exceptions/TenantAlreadyInitialized");
const TenantAlreadySeeded_1 = require("./exceptions/TenantAlreadySeeded");
const TenantDatabaseNotBuilt_1 = require("./exceptions/TenantDatabaseNotBuilt");
const throwErrorIfTenantAlreadySeeded = (tenant) => {
    if (tenant.seededAt) {
        throw new TenantAlreadySeeded_1.TenantAlreadySeeded();
    }
};
exports.throwErrorIfTenantAlreadySeeded = throwErrorIfTenantAlreadySeeded;
const throwErrorIfTenantNotBuilt = (tenant) => {
    if (!tenant.initializedAt) {
        throw new TenantDatabaseNotBuilt_1.TenantDatabaseNotBuilt();
    }
};
exports.throwErrorIfTenantNotBuilt = throwErrorIfTenantNotBuilt;
const throwErrorIfTenantAlreadyInitialized = (tenant) => {
    if (tenant.initializedAt) {
        throw new TenantAlreadyInitialized_1.TenantAlreadyInitialized();
    }
};
exports.throwErrorIfTenantAlreadyInitialized = throwErrorIfTenantAlreadyInitialized;
//# sourceMappingURL=_utils.js.map