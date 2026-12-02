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
exports.CreateWorkspaceService = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
const knex_1 = require("knex");
const event_emitter_1 = require("@nestjs/event-emitter");
const UserTenant_model_1 = require("../../../System/models/UserTenant.model");
const Tenant_repository_1 = require("../../../System/repositories/Tenant.repository");
const Organization_utils_1 = require("../../../Organization/Organization.utils");
const Organization_types_1 = require("../../../Organization/Organization.types");
const SystemDB_constants_1 = require("../../../System/SystemDB/SystemDB.constants");
const events_1 = require("../../../../common/events/events");
let CreateWorkspaceService = class CreateWorkspaceService {
    constructor(userTenantModel, systemKnex, tenantRepository, eventEmitter, organizationBuildQueue) {
        this.userTenantModel = userTenantModel;
        this.systemKnex = systemKnex;
        this.tenantRepository = tenantRepository;
        this.eventEmitter = eventEmitter;
        this.organizationBuildQueue = organizationBuildQueue;
    }
    async createWorkspace(userId, dto) {
        const transformedDto = (0, Organization_utils_1.transformBuildDto)(dto);
        const tenant = await this.systemKnex.transaction(async (trx) => {
            const tenant = await this.tenantRepository.createWithUniqueOrgId(undefined, trx);
            await this.userTenantModel.query(trx).insert({
                userId,
                tenantId: tenant.id,
                role: 'owner',
            });
            await this.tenantRepository.saveMetadata(tenant.id, transformedDto, trx);
            return tenant;
        });
        await this.eventEmitter.emitAsync(events_1.events.workspace.created, {
            tenantId: tenant.id,
            organizationId: tenant.organizationId,
            userId,
            buildDTO: transformedDto,
        });
        const jobMeta = await this.organizationBuildQueue.add(Organization_types_1.OrganizationBuildQueueJob, {
            organizationId: tenant.organizationId,
            userId,
            buildDto: transformedDto,
        });
        return {
            organizationId: tenant.organizationId,
            jobId: jobMeta.id,
        };
    }
};
exports.CreateWorkspaceService = CreateWorkspaceService;
exports.CreateWorkspaceService = CreateWorkspaceService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(UserTenant_model_1.UserTenant.name)),
    __param(1, (0, common_1.Inject)(SystemDB_constants_1.SystemKnexConnection)),
    __param(4, (0, bullmq_1.InjectQueue)(Organization_types_1.OrganizationBuildQueue)),
    __metadata("design:paramtypes", [Object, Function, Tenant_repository_1.TenantRepository,
        event_emitter_1.EventEmitter2,
        bullmq_2.Queue])
], CreateWorkspaceService);
//# sourceMappingURL=CreateWorkspace.service.js.map