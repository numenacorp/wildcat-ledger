"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.collationOf = exports.DEFAULT_DATABASE_CHARSET = void 0;
exports.resolveDatabaseCharset = resolveDatabaseCharset;
const COLLATIONS = {
    utf8mb4: 'utf8mb4_unicode_ci',
    utf8: 'utf8_general_ci',
};
exports.DEFAULT_DATABASE_CHARSET = 'utf8mb4';
function resolveDatabaseCharset(...candidates) {
    const value = candidates.find((candidate) => candidate && candidate.trim());
    if (!value)
        return exports.DEFAULT_DATABASE_CHARSET;
    const charset = value.trim().toLowerCase();
    if (!(charset in COLLATIONS)) {
        throw new Error(`Unsupported database charset "${value}". Use utf8mb4 or utf8.`);
    }
    return charset;
}
const collationOf = (charset) => COLLATIONS[charset];
exports.collationOf = collationOf;
//# sourceMappingURL=database-charset.js.map