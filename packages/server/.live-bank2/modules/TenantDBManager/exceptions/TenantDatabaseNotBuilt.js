"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantDatabaseNotBuilt = void 0;
class TenantDatabaseNotBuilt extends Error {
    constructor(description = 'Tenant database is not built yet.') {
        super(description);
        this.name = 'TenantDatabaseNotBuilt';
    }
}
exports.TenantDatabaseNotBuilt = TenantDatabaseNotBuilt;
//# sourceMappingURL=TenantDatabaseNotBuilt.js.map