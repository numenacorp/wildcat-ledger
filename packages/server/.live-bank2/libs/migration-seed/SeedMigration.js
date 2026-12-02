"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedMigration = void 0;
const Bluebird = require("bluebird");
const TableUtils_1 = require("./TableUtils");
const SeederConfig_1 = require("./SeederConfig");
const MigrateUtils_1 = require("./MigrateUtils");
class SeedMigration {
    constructor(knex, context) {
        this.knex = knex;
        this.config = (0, SeederConfig_1.default)(this.knex.client.config.seeds, undefined);
        this.migrationSource = this.config.migrationSource;
        this.context = context;
    }
    async latest(config = null) {
        this.config = (0, SeederConfig_1.default)(config, this.config);
        await (0, MigrateUtils_1.ensureMigrationTables)(this.config.tableName, null, this.knex);
        const [all, completed] = await (0, MigrateUtils_1.listAllAndCompleted)(this.config, this.knex);
        const migrations = (0, MigrateUtils_1.getNewMigrations)(this.migrationSource, all, completed);
        return this.knex.transaction((trx) => {
            return this.runBatch(migrations, 'up', trx);
        });
    }
    migrateLockTable(trx) {
        const tableName = (0, TableUtils_1.getLockTableName)(this.config.tableName);
        return (0, TableUtils_1.getTable)(this.knex, tableName, this.config.schemaName)
            .transacting(trx)
            .where('is_locked', '=', 0)
            .update({ is_locked: 1 })
            .then((rowCount) => {
            if (rowCount != 1) {
                throw new Error('Migration table is already locked');
            }
        });
    }
    migrationLock(trx) {
        return this.migrateLockTable(trx);
    }
    freeLock(trx = this.knex) {
        const tableName = (0, TableUtils_1.getLockTableName)(this.config.tableName);
        return (0, TableUtils_1.getTable)(trx, tableName, this.config.schemaName).update({
            is_locked: 0,
        });
    }
    latestBatchNumber(trx = this.knex) {
        return trx
            .from((0, TableUtils_1.getTableName)(this.config.tableName, this.config.schemaName))
            .max('batch as max_batch')
            .then((obj) => obj[0].max_batch || 0);
    }
    waterfallBatch(batchNo, migrations, direction, trx) {
        const { tableName } = this.config;
        return Bluebird.each(migrations, (migration) => {
            const name = this.migrationSource.getMigrationName(migration);
            return this.migrationSource
                .getMigration(migration)
                .then((migrationContent) => this.runMigrationContent(migrationContent.default, direction, trx))
                .then(() => {
                if (direction === 'up') {
                    return trx.into((0, TableUtils_1.getTableName)(tableName)).insert({
                        name,
                        batch: batchNo,
                        migration_time: new Date(),
                    });
                }
                if (direction === 'down') {
                    return trx.from((0, TableUtils_1.getTableName)(tableName)).where({ name }).del();
                }
            });
        });
    }
    runMigrationContent(Migration, direction, trx) {
        const instance = new Migration(trx);
        if (this.context.i18n) {
            instance.setI18n(this.context.i18n);
        }
        instance.setTenant(this.context.tenant);
        return instance[direction](trx);
    }
    async validateMigrationStructure(migration) {
        const migrationName = this.migrationSource.getMigrationName(migration);
        const migrationContent = await this.migrationSource.getMigration(migration);
        if (typeof migrationContent.up !== 'function' ||
            typeof migrationContent.down !== 'function') {
            throw new Error(`Invalid migration: ${migrationName} must have both an up and down function`);
        }
        return migration;
    }
    async runBatch(migrations, direction, trx) {
        await this.migrationLock(trx);
        const completed = await (0, MigrateUtils_1.listCompleted)(this.config.tableName, this.config.schemaName, trx);
        const newMigrations = (0, MigrateUtils_1.getNewMigrations)(this.config.migrationSource, migrations, completed);
        const batchNo = await this.latestBatchNumber(trx);
        const newBatchNo = direction === 'up' ? batchNo + 1 : batchNo;
        await this.waterfallBatch(newBatchNo, newMigrations, direction, trx);
        await this.freeLock(trx);
    }
}
exports.SeedMigration = SeedMigration;
//# sourceMappingURL=SeedMigration.js.map