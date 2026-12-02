"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FsMigrations = exports.DEFAULT_LOAD_EXTENSIONS = void 0;
const path = require("path");
const fs = require("fs");
const lodash_1 = require("lodash");
const util_1 = require("util");
const Utils_1 = require("./Utils");
const constants_1 = require("./constants");
Object.defineProperty(exports, "DEFAULT_LOAD_EXTENSIONS", { enumerable: true, get: function () { return constants_1.DEFAULT_LOAD_EXTENSIONS; } });
const MigrateUtils_1 = require("./MigrateUtils");
class FsMigrations {
    constructor(migrationDirectories, sortDirsSeparately, loadExtensions) {
        this.sortDirsSeparately = sortDirsSeparately;
        if (!Array.isArray(migrationDirectories)) {
            migrationDirectories = [migrationDirectories];
        }
        this.migrationsPaths = migrationDirectories;
        this.loadExtensions = loadExtensions || constants_1.DEFAULT_LOAD_EXTENSIONS;
        this.seedsDirectory = migrationDirectories[0] || '';
    }
    getMigrations(loadExtensions = null) {
        const readMigrationsPromises = this.migrationsPaths.map((configDir) => {
            const absoluteDir = path.resolve(process.cwd(), configDir);
            const readdir = (0, util_1.promisify)(fs.readdir);
            return readdir(absoluteDir).then((files) => ({
                files,
                configDir,
                absoluteDir,
            }));
        });
        return Promise.all(readMigrationsPromises).then((allMigrations) => {
            const migrations = allMigrations.reduce((acc, migrationDirectory) => {
                if (this.sortDirsSeparately) {
                    migrationDirectory.files = migrationDirectory.files.sort();
                }
                migrationDirectory.files.forEach((file) => acc.push({ file, directory: migrationDirectory.configDir }));
                return acc;
            }, []);
            if (this.sortDirsSeparately) {
                return (0, MigrateUtils_1.filterMigrations)(this, migrations, loadExtensions || this.loadExtensions);
            }
            return (0, MigrateUtils_1.filterMigrations)(this, (0, lodash_1.sortBy)(migrations, 'file'), loadExtensions || this.loadExtensions);
        });
    }
    getMigrationName(migration) {
        return migration.file;
    }
    getMigration(migration) {
        return (0, Utils_1.importWebpackSeedModule)(migration.file.replace('.ts', ''), this.seedsDirectory);
    }
}
exports.FsMigrations = FsMigrations;
//# sourceMappingURL=FsMigrations.js.map