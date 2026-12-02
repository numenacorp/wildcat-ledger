"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantDBManager = void 0;
const knex_1 = require("knex");
const TenantDBAlreadyExists_1 = require("./exceptions/TenantDBAlreadyExists");
const sanitize_database_name_1 = require("../../utils/sanitize-database-name");
const config_1 = require("@nestjs/config");
const database_charset_1 = require("../../common/config/database-charset");
const SystemDB_constants_1 = require("../System/SystemDB/SystemDB.constants");
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
const TenancyDB_constants_1 = require("../Tenancy/TenancyDB/TenancyDB.constants");
let TenantDBManager = class TenantDBManager {
    constructor(configService, tenancyContext, tenantKnex, systemKnex) {
        this.configService = configService;
        this.tenancyContext = tenancyContext;
        this.tenantKnex = tenantKnex;
        this.systemKnex = systemKnex;
    }
    getDatabaseName(tenant) {
        return (0, sanitize_database_name_1.sanitizeDatabaseName)(`${this.configService.get('tenantDatabase.dbNamePrefix')}${tenant.organizationId}`);
    }
    async databaseExists() {
        const tenant = await this.tenancyContext.getTenant();
        const databaseName = this.getDatabaseName(tenant);
        const results = await this.systemKnex.raw('SELECT * FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME = "' +
            databaseName +
            '"');
        return results[0].length > 0;
    }
    async createDatabase() {
        const tenant = await this.tenancyContext.getTenant();
        const databaseName = this.getDatabaseName(tenant);
        await this.throwErrorIfTenantDBExists(tenant);
        const charset = this.configService.get('tenantDatabase.charset');
        await this.systemKnex.raw(`CREATE DATABASE ${databaseName} DEFAULT CHARACTER SET ${charset} DEFAULT COLLATE ${(0, database_charset_1.collationOf)(charset)}`);
    }
    async dropDatabaseIfExists() {
        const _tenant = await this.tenancyContext.getTenant();
        const isExists = await this.databaseExists();
        if (!isExists) {
            return;
        }
        await this.dropDatabase();
    }
    async dropDatabase() {
        const tenant = await this.tenancyContext.getTenant();
        const databaseName = this.getDatabaseName(tenant);
        await this.systemKnex.raw(`DROP DATABASE IF EXISTS ${databaseName}`);
    }
    async migrate() {
        await this.tenantKnex().migrate.latest();
    }
    async throwErrorIfTenantDBExists(_tenant) {
        const isExists = await this.databaseExists();
        if (isExists) {
            throw new TenantDBAlreadyExists_1.TenantDBAlreadyExists();
        }
    }
};
exports.TenantDBManager = TenantDBManager;
TenantDBManager.knexCache = {};
exports.TenantDBManager = TenantDBManager = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __param(3, (0, common_1.Inject)(SystemDB_constants_1.SystemKnexConnection)),
    __metadata("design:paramtypes", [config_1.ConfigService,
        TenancyContext_service_1.TenancyContext, Function, Function])
], TenantDBManager);
//# sourceMappingURL=TenantDBManager.js.map