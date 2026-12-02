"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizeDatabaseName = sanitizeDatabaseName;
function sanitizeDatabaseName(dbName) {
    return dbName.replace(/[^a-zA-Z0-9_]/g, '');
}
//# sourceMappingURL=sanitize-database-name.js.map