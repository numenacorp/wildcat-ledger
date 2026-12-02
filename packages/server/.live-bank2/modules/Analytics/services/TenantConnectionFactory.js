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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenantConnectionFactory = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const knex_1 = require("knex");
const LRUCache = require("lru-cache");
const objection_1 = require("objection");
const database_constants_1 = require("../../../common/constants/database.constants");
let TenantConnectionFactory = class TenantConnectionFactory {
    constructor(configService) {
        this.configService = configService;
        this.lruCache = new LRUCache();
    }
    getTenantKnex(organizationId) {
        const databaseName = this.getDatabaseName(organizationId);
        const cached = this.lruCache.get(databaseName);
        if (cached)
            return cached;
        const knexInstance = this.buildKnex(databaseName);
        this.lruCache.set(databaseName, knexInstance);
        return knexInstance;
    }
    createTenantKnex(organizationId) {
        return this.buildKnex(this.getDatabaseName(organizationId));
    }
    getDatabaseName(organizationId) {
        return `${this.configService.get('tenantDatabase.dbNamePrefix')}${organizationId}`;
    }
    buildKnex(databaseName) {
        return (0, knex_1.default)({
            client: this.configService.get('tenantDatabase.client'),
            connection: {
                host: this.configService.get('tenantDatabase.host'),
                port: this.configService.get('tenantDatabase.port'),
                user: this.configService.get('tenantDatabase.user'),
                password: this.configService.get('tenantDatabase.password'),
                database: databaseName,
                charset: this.configService.get('tenantDatabase.charset'),
                ssl: this.configService.get('tenantDatabase.ssl'),
                ...database_constants_1.DATE_ONLY_COLUMNS_OPTIONS,
            },
            pool: { min: 0, max: 5 },
            ...(0, objection_1.knexSnakeCaseMappers)({ upperCase: true }),
        });
    }
};
exports.TenantConnectionFactory = TenantConnectionFactory;
exports.TenantConnectionFactory = TenantConnectionFactory = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], TenantConnectionFactory);
//# sourceMappingURL=TenantConnectionFactory.js.map