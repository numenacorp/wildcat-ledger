"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTable = getTable;
exports.getTableName = getTableName;
exports.getLockTableName = getLockTableName;
exports.getLockTableNameWithSchema = getLockTableNameWithSchema;
function getTable(trx, tableName, schemaName = null) {
    return schemaName ? trx(tableName).withSchema(schemaName) : trx(tableName);
}
function getTableName(tableName, schemaName = null) {
    return schemaName ? `${schemaName}.${tableName}` : tableName;
}
function getLockTableName(tableName) {
    return `${tableName}_lock`;
}
function getLockTableNameWithSchema(tableName, schemaName = null) {
    return schemaName
        ? `${schemaName} + ${getLockTableName(tableName)}`
        : getLockTableName(tableName);
}
//# sourceMappingURL=TableUtils.js.map