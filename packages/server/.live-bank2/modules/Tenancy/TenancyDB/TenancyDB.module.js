"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenancyDatabaseModule = exports.TenancyDatabaseProxyProvider = void 0;
const knex_1 = require("knex");
const LRUCache = require("lru-cache");
const common_1 = require("@nestjs/common");
const objection_1 = require("objection");
const nestjs_cls_1 = require("nestjs-cls");
const config_1 = require("@nestjs/config");
const database_constants_1 = require("../../../common/constants/database.constants");
const TenancyDB_constants_1 = require("./TenancyDB.constants");
const UnitOfWork_service_1 = require("./UnitOfWork.service");
const lruCache = new LRUCache();
exports.TenancyDatabaseProxyProvider = nestjs_cls_1.ClsModule.forFeatureAsync({
    provide: TenancyDB_constants_1.TENANCY_DB_CONNECTION,
    global: true,
    strict: true,
    inject: [config_1.ConfigService, nestjs_cls_1.ClsService],
    useFactory: async (configService, cls) => () => {
        const organizationId = cls.get('organizationId');
        const database = `bigcapital_tenant_${organizationId}`;
        const cachedInstance = lruCache.get(database);
        if (cachedInstance) {
            return cachedInstance;
        }
        const knexInstance = (0, knex_1.default)({
            client: configService.get('tenantDatabase.client'),
            connection: {
                host: configService.get('tenantDatabase.host'),
                port: configService.get('tenantDatabase.port'),
                user: configService.get('tenantDatabase.user'),
                password: configService.get('tenantDatabase.password'),
                database,
                charset: configService.get('tenantDatabase.charset'),
                ssl: configService.get('tenantDatabase.ssl'),
                ...database_constants_1.DATE_ONLY_COLUMNS_OPTIONS,
            },
            migrations: {
                directory: configService.get('tenantDatabase.migrationsDir'),
                loadExtensions: [__filename.endsWith('.ts') ? '.ts' : '.js'],
            },
            seeds: {
                directory: configService.get('tenantDatabase.seedsDir'),
            },
            pool: { min: 0, max: configService.get('tenantDatabase.poolMax') },
            ...(0, objection_1.knexSnakeCaseMappers)({ upperCase: true }),
        });
        lruCache.set(database, knexInstance);
        return knexInstance;
    },
    type: 'function',
});
let TenancyDatabaseModule = class TenancyDatabaseModule {
};
exports.TenancyDatabaseModule = TenancyDatabaseModule;
exports.TenancyDatabaseModule = TenancyDatabaseModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [exports.TenancyDatabaseProxyProvider],
        providers: [UnitOfWork_service_1.UnitOfWork],
        exports: [UnitOfWork_service_1.UnitOfWork],
    })
], TenancyDatabaseModule);
//# sourceMappingURL=TenancyDB.module.js.map