"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveDatabaseSsl = resolveDatabaseSsl;
function resolveDatabaseSsl(...candidates) {
    const value = candidates.find((candidate) => candidate && candidate.trim());
    return value && ['true', '1'].includes(value.trim().toLowerCase())
        ? { rejectUnauthorized: true }
        : undefined;
}
//# sourceMappingURL=database-ssl.js.map