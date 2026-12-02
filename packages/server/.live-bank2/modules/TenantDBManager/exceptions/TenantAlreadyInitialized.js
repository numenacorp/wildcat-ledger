"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantAlreadyInitialized = void 0;
class TenantAlreadyInitialized extends Error {
    constructor(description = 'Tenant is already initialized') {
        super(description);
        this.name = 'TenantAlreadyInitialized';
    }
}
exports.TenantAlreadyInitialized = TenantAlreadyInitialized;
//# sourceMappingURL=TenantAlreadyInitialized.js.map