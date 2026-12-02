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
exports.DeleteWorkspaceJobService = void 0;
const bullmq_1 = require("bullmq");
const bullmq_2 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const ServiceError_1 = require("../../../Items/ServiceError");
const UserTenant_model_1 = require("../../../System/models/UserTenant.model");
const TenantModel_1 = require("../../../System/models/TenantModel");
const Workspaces_types_1 = require("../Workspaces.types");
const events_1 = require("../../../../common/events/events");
const Workspaces_constants_1 = require("../Workspaces.constants");
let DeleteWorkspaceJobService = class DeleteWorkspaceJobService {
    constructor(userTenantModel, tenantModel, deleteWorkspaceQueue, eventEmitter) {
        this.userTenantModel = userTenantModel;
        this.tenantModel = tenantModel;
        this.deleteWorkspaceQueue = deleteWorkspaceQueue;
        this.eventEmitter = eventEmitter;
    }
    async initiateDelete(userId, organizationId) {
        const tenant = await this.tenantModel.query().findOne({ organizationId });
        if (!tenant) {
            throw new ServiceError_1.ServiceError(Workspaces_constants_1.WorkspacesError.WORKSPACE_NOT_FOUND);
        }
        const membership = await this.userTenantModel
            .query()
            .findOne({ userId, tenantId: tenant.id });
        if (!membership || membership.role !== 'owner') {
            throw new ServiceError_1.ServiceError(Workspaces_constants_1.WorkspacesError.NOT_WORKSPACE_OWNER);
        }
        if (tenant.isDeleting) {
            throw new ServiceError_1.ServiceError(Workspaces_constants_1.WorkspacesError.WORKSPACE_DELETING);
        }
        await this.eventEmitter.emitAsync(events_1.events.workspace.deleting, {
            organizationId,
            userId,
            tenantId: tenant.id,
        });
        await this.tenantModel.query().findById(tenant.id).patch({
            isDeleting: true,
        });
        const job = await this.deleteWorkspaceQueue.add('delete-workspace', {
            organizationId,
            userId,
        });
        return {
            jobId: job.id,
            organizationId,
        };
    }
};
exports.DeleteWorkspaceJobService = DeleteWorkspaceJobService;
exports.DeleteWorkspaceJobService = DeleteWorkspaceJobService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(UserTenant_model_1.UserTenant.name)),
    __param(1, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __param(2, (0, bullmq_2.InjectQueue)(Workspaces_types_1.DeleteWorkspaceQueue)),
    __metadata("design:paramtypes", [Object, Object, bullmq_1.Queue,
        event_emitter_1.EventEmitter2])
], DeleteWorkspaceJobService);
//# sourceMappingURL=DeleteWorkspaceJob.service.js.map