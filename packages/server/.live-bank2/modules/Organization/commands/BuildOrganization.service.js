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
exports.BuildOrganizationService = void 0;
const bullmq_1 = require("bullmq");
const bullmq_2 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const nestjs_cls_1 = require("nestjs-cls");
const Organization_types_1 = require("../Organization.types");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const _utils_1 = require("../Organization/_utils");
const event_emitter_1 = require("@nestjs/event-emitter");
const TenantsManager_1 = require("../../TenantDBManager/TenantsManager");
const events_1 = require("../../../common/events/events");
const Organization_utils_1 = require("../Organization.utils");
const Tenant_repository_1 = require("../../System/repositories/Tenant.repository");
const TenantModel_1 = require("../../System/models/TenantModel");
const SystemUser_1 = require("../../System/models/SystemUser");
let BuildOrganizationService = class BuildOrganizationService {
    constructor(eventPublisher, tenantsManager, tenancyContext, tenantRepository, clsService, organizationBuildQueue, tenantModel, systemUserModel) {
        this.eventPublisher = eventPublisher;
        this.tenantsManager = tenantsManager;
        this.tenancyContext = tenancyContext;
        this.tenantRepository = tenantRepository;
        this.clsService = clsService;
        this.organizationBuildQueue = organizationBuildQueue;
        this.tenantModel = tenantModel;
        this.systemUserModel = systemUserModel;
    }
    async build(buildDTO) {
        const tenant = await this.tenancyContext.getTenant();
        const systemUser = await this.tenancyContext.getSystemUser();
        (0, _utils_1.throwIfTenantInitizalized)(tenant);
        await this.tenantsManager.dropDatabaseIfExists();
        await this.tenantsManager.createDatabase();
        await this.tenantsManager.migrateTenant();
        await this.tenantsManager.seedTenant();
        await this.eventPublisher.emitAsync(events_1.events.organization.build, {
            tenantId: tenant.id,
            buildDTO,
            systemUser,
        });
        await this.tenantRepository.markAsBuilt().findById(tenant.id);
        await this.tenantRepository.markAsBuildCompleted().findById(tenant.id);
        await this.tenantRepository.flagTenantDBBatch().findById(tenant.id);
        await this.eventPublisher.emitAsync(events_1.events.organization.built, {
            tenantId: tenant.id,
        });
    }
    async buildRunJob(buildDTO) {
        const tenant = await this.tenancyContext.getTenant();
        const systemUser = await this.tenancyContext.getSystemUser();
        (0, _utils_1.throwIfTenantInitizalized)(tenant);
        (0, _utils_1.throwIfTenantIsBuilding)(tenant);
        const transformedBuildDTO = (0, Organization_utils_1.transformBuildDto)(buildDTO);
        await this.tenantRepository.saveMetadata(tenant.id, transformedBuildDTO);
        const jobMeta = await this.organizationBuildQueue.add(Organization_types_1.OrganizationBuildQueueJob, {
            organizationId: tenant.organizationId,
            userId: systemUser.id,
            buildDto: transformedBuildDTO,
        });
        return {
            delay: jobMeta.delay,
            processedOn: jobMeta.processedOn,
            jobId: jobMeta.id,
        };
    }
    async markAsBuilding(buildJobId) {
        const tenant = await this.tenancyContext.getTenant();
        await this.tenantRepository.markAsBuilding(buildJobId).findById(tenant.id);
    }
    async revertBuildRunJob() {
        const tenant = await this.tenancyContext.getTenant();
        await this.tenantRepository.markAsBuildCompleted().findById(tenant.id);
    }
    async buildForTenant(tenantId, userId, buildDTO) {
        const tenant = await this.tenantModel.query().findById(tenantId);
        const systemUser = await this.systemUserModel.query().findById(userId);
        if (!tenant) {
            throw new Error('Tenant not found');
        }
        if (!systemUser) {
            throw new Error('System user not found');
        }
        (0, _utils_1.throwIfTenantInitizalized)(tenant);
        this.clsService.set('organizationId', tenant.organizationId);
        this.clsService.set('userId', userId);
        await this.tenantsManager.dropDatabaseIfExists();
        await this.tenantsManager.createDatabase();
        await this.tenantsManager.migrateTenant();
        await this.tenantsManager.seedTenant();
        await this.eventPublisher.emitAsync(events_1.events.organization.build, {
            tenantId: tenant.id,
            buildDTO,
            systemUser,
        });
        await this.tenantRepository.markAsBuilt().findById(tenant.id);
        await this.tenantRepository.markAsBuildCompleted().findById(tenant.id);
        await this.tenantRepository.flagTenantDBBatch().findById(tenant.id);
        await this.eventPublisher.emitAsync(events_1.events.organization.built, {
            tenantId: tenant.id,
        });
    }
};
exports.BuildOrganizationService = BuildOrganizationService;
exports.BuildOrganizationService = BuildOrganizationService = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, bullmq_2.InjectQueue)(Organization_types_1.OrganizationBuildQueue)),
    __param(6, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __param(7, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        TenantsManager_1.TenantsManagerService,
        TenancyContext_service_1.TenancyContext,
        Tenant_repository_1.TenantRepository,
        nestjs_cls_1.ClsService,
        bullmq_1.Queue, Object, Object])
], BuildOrganizationService);
//# sourceMappingURL=BuildOrganization.service.js.map