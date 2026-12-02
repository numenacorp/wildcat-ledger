"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
const database_charset_1 = require("./database-charset");
const database_ssl_1 = require("./database-ssl");
exports.default = (0, config_1.registerAs)('systemDatabase', () => ({
    client: 'mysql',
    host: process.env.SYSTEM_DB_HOST || process.env.DB_HOST,
    port: process.env.SYSTEM_DB_PORT || process.env.DB_PORT || 3306,
    user: process.env.SYSTEM_DB_USER || process.env.DB_USER,
    password: process.env.SYSTEM_DB_PASSWORD || process.env.DB_PASSWORD,
    databaseName: process.env.SYSTEM_DB_NAME || process.env.DB_NAME,
    charset: (0, database_charset_1.resolveDatabaseCharset)(process.env.SYSTEM_DB_CHARSET, process.env.DB_CHARSET),
    ssl: (0, database_ssl_1.resolveDatabaseSsl)(process.env.SYSTEM_DB_SSL, process.env.DB_SSL),
    migrationDir: process.env.SYSTEM_DB_MIGRATION_DIR || './src/database/system/migrations',
    seedsDir: process.env.SYSTEM_DB_SEEDS_DIR || './src/database/system/seeds',
}));
//# sourceMappingURL=system-database.js.map