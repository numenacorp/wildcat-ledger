"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantAlreadySeeded = void 0;
class TenantAlreadySeeded extends Error {
    constructor(description = 'Tenant is already seeded') {
        super(description);
        this.name = 'TenantAlreadySeeded';
    }
}
exports.TenantAlreadySeeded = TenantAlreadySeeded;
//# sourceMappingURL=TenantAlreadySeeded.js.map