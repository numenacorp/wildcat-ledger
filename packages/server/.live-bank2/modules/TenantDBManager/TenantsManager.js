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
exports.TenantsManagerService = void 0;
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
const event_emitter_1 = require("@nestjs/event-emitter");
const TenantDBManager_1 = require("./TenantDBManager");
const events_1 = require("../../common/events/events");
const _utils_1 = require("./_utils");
const SeedMigration_1 = require("../../libs/migration-seed/SeedMigration");
const Tenant_repository_1 = require("../System/repositories/Tenant.repository");
const TenancyContext_service_1 = require("../Tenancy/TenancyContext.service");
const TenancyDB_constants_1 = require("../Tenancy/TenancyDB/TenancyDB.constants");
let TenantsManagerService = class TenantsManagerService {
    constructor(tenantDbManager, tenancyContext, eventEmitter, tenantRepository, i18nService, tenantKnex) {
        this.tenantDbManager = tenantDbManager;
        this.tenancyContext = tenancyContext;
        this.eventEmitter = eventEmitter;
        this.tenantRepository = tenantRepository;
        this.i18nService = i18nService;
        this.tenantKnex = tenantKnex;
    }
    async createTenant() {
        return this.tenantRepository.createWithUniqueOrgId();
    }
    async createDatabase() {
        const tenant = await this.tenancyContext.getTenant();
        (0, _utils_1.throwErrorIfTenantAlreadyInitialized)(tenant);
        await this.tenantDbManager.createDatabase();
        await this.eventEmitter.emitAsync(events_1.events.tenantManager.databaseCreated);
    }
    async dropDatabaseIfExists() {
        await this.tenantDbManager.dropDatabaseIfExists();
    }
    async hasDatabase() {
        return this.tenantDbManager.databaseExists();
    }
    async migrateTenant() {
        const tenant = await this.tenancyContext.getTenant();
        (0, _utils_1.throwErrorIfTenantAlreadyInitialized)(tenant);
        await this.tenantDbManager.migrate();
        await this.tenantRepository.markAsInitialized().findById(tenant.id);
        this.eventEmitter.emitAsync(events_1.events.tenantManager.tenantMigrated, {
            tenantId: tenant.id,
        });
    }
    async seedTenant() {
        const tenant = await this.tenancyContext.getTenant();
        (0, _utils_1.throwErrorIfTenantNotBuilt)(tenant);
        (0, _utils_1.throwErrorIfTenantAlreadySeeded)(tenant);
        const seedContext = await this.getSeedMigrationContext();
        await new SeedMigration_1.SeedMigration(this.tenantKnex(), seedContext).latest();
        await this.tenantRepository.markAsSeeded().findById(tenant.id);
        this.eventEmitter.emitAsync(events_1.events.tenantManager.tenantSeeded, {
            tenantId: tenant.id,
        });
    }
    async getSeedMigrationContext() {
        const tenant = await this.tenancyContext.getTenant(true);
        return {
            knex: this.tenantKnex(),
            i18n: this.i18nService,
            tenant,
        };
    }
};
exports.TenantsManagerService = TenantsManagerService;
exports.TenantsManagerService = TenantsManagerService = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [TenantDBManager_1.TenantDBManager,
        TenancyContext_service_1.TenancyContext,
        event_emitter_1.EventEmitter2,
        Tenant_repository_1.TenantRepository,
        nestjs_i18n_1.I18nService, Function])
], TenantsManagerService);
//# sourceMappingURL=TenantsManager.js.map