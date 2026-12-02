"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantDBAlreadyExists = void 0;
class TenantDBAlreadyExists extends Error {
    constructor(description = 'Tenant DB is already exists.') {
        super(description);
        this.name = 'TenantDBAlreadyExists';
    }
}
exports.TenantDBAlreadyExists = TenantDBAlreadyExists;
//# sourceMappingURL=TenantDBAlreadyExists.js.map