"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const path = require("path");
const config_1 = require("@nestjs/config");
const database_charset_1 = require("./database-charset");
const database_ssl_1 = require("./database-ssl");
exports.default = (0, config_1.registerAs)('tenantDatabase', () => ({
    client: 'mysql',
    host: process.env.TENANT_DB_HOST || process.env.DB_HOST,
    port: process.env.TENANT_DB_PORT || process.env.DB_PORT || 3306,
    user: process.env.TENANT_DB_USER || process.env.DB_USER,
    password: process.env.TENANT_DB_PASSWORD || process.env.DB_PASSWORD,
    charset: (0, database_charset_1.resolveDatabaseCharset)(process.env.TENANT_DB_CHARSET, process.env.DB_CHARSET),
    ssl: (0, database_ssl_1.resolveDatabaseSsl)(process.env.TENANT_DB_SSL, process.env.DB_SSL),
    dbNamePrefix: process.env.TENANT_DB_NAME_PERFIX || 'bigcapital_tenant_',
    poolMax: parseInt(process.env.TENANT_DB_POOL_MAX, 10) || 7,
    migrationsDir: path.join(__dirname, '../../database/tenant/migrations'),
    seedsDir: path.join(__dirname, '../../database/tenant/seeds/core'),
}));
//# sourceMappingURL=tenant-database.js.map