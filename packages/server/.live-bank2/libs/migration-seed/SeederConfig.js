"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = getMergedConfig;
const FsMigrations_1 = require("./FsMigrations");
const CONFIG_DEFAULT = Object.freeze({
    extension: 'js',
    loadExtensions: FsMigrations_1.DEFAULT_LOAD_EXTENSIONS,
    tableName: 'bigcapital_seeds',
    schemaName: null,
    directory: './migrations',
    disableTransactions: false,
    disableMigrationsListValidation: false,
    sortDirsSeparately: false,
});
function getMergedConfig(config, currentConfig) {
    const mergedConfig = {
        ...CONFIG_DEFAULT,
        ...(currentConfig || {}),
        ...config,
    };
    if (config &&
        (config.directory ||
            config.sortDirsSeparately !== undefined ||
            config.loadExtensions)) {
        mergedConfig.migrationSource = null;
    }
    if (!mergedConfig.migrationSource) {
        mergedConfig.migrationSource = new FsMigrations_1.FsMigrations(mergedConfig.directory, mergedConfig.sortDirsSeparately, mergedConfig.loadExtensions);
    }
    return mergedConfig;
}
//# sourceMappingURL=SeederConfig.js.map