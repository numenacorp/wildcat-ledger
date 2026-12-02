"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ensureMigrationTables = ensureMigrationTables;
exports.listCompleted = listCompleted;
exports.listAllAndCompleted = listAllAndCompleted;
exports.getNewMigrations = getNewMigrations;
exports.filterMigrations = filterMigrations;
const lodash_1 = require("lodash");
const path = require("path");
const TableUtils_1 = require("./TableUtils");
function getSchemaBuilder(trxOrKnex, schemaName = null) {
    return schemaName
        ? trxOrKnex.schema.withSchema(schemaName)
        : trxOrKnex.schema;
}
function createMigrationTable(tableName, schemaName, trxOrKnex) {
    return getSchemaBuilder(trxOrKnex, schemaName).createTable((0, TableUtils_1.getTableName)(tableName), (t) => {
        t.increments();
        t.string('name');
        t.integer('batch');
        t.timestamp('migration_time');
    });
}
function createMigrationLockTable(tableName, schemaName, trxOrKnex) {
    return getSchemaBuilder(trxOrKnex, schemaName).createTable(tableName, (t) => {
        t.increments('index').primary();
        t.integer('is_locked');
    });
}
function ensureMigrationTables(tableName, schemaName, trxOrKnex) {
    const lockTable = (0, TableUtils_1.getLockTableName)(tableName);
    const lockTableWithSchema = (0, TableUtils_1.getLockTableNameWithSchema)(tableName, schemaName);
    return getSchemaBuilder(trxOrKnex, schemaName)
        .hasTable(tableName)
        .then((exists) => {
        return !exists && createMigrationTable(tableName, schemaName, trxOrKnex);
    })
        .then(() => {
        return getSchemaBuilder(trxOrKnex, schemaName).hasTable(lockTable);
    })
        .then((exists) => {
        return (!exists && createMigrationLockTable(lockTable, schemaName, trxOrKnex));
    })
        .then(() => {
        return (0, TableUtils_1.getTable)(trxOrKnex, lockTable, schemaName).select('*');
    })
        .then((data) => {
        return (!data.length &&
            trxOrKnex.into(lockTableWithSchema).insert({ is_locked: 0 }));
    });
}
function listAll(migrationSource, loadExtensions) {
    return migrationSource.getMigrations(loadExtensions);
}
async function listCompleted(tableName, schemaName, trxOrKnex) {
    const completedMigrations = await trxOrKnex
        .from((0, TableUtils_1.getTableName)(tableName, schemaName))
        .orderBy('id')
        .select('name');
    return completedMigrations.map((migration) => {
        return migration.name;
    });
}
function listAllAndCompleted(config, trxOrKnex) {
    return Promise.all([
        listAll(config.migrationSource, config.loadExtensions),
        listCompleted(config.tableName, config.schemaName, trxOrKnex),
    ]);
}
function getNewMigrations(migrationSource, all, completed) {
    return (0, lodash_1.differenceWith)(all, completed, (allMigration, completedMigration) => {
        return (completedMigration === migrationSource.getMigrationName(allMigration));
    });
}
function startsWithNumber(str) {
    return /^\d/.test(str);
}
function filterMigrations(migrationSource, migrations, loadExtensions) {
    return migrations.filter((migration) => {
        const migrationName = migrationSource.getMigrationName(migration);
        const extension = path.extname(migrationName);
        return (loadExtensions.includes(extension) && startsWithNumber(migrationName));
    });
}
//# sourceMappingURL=MigrateUtils.js.map