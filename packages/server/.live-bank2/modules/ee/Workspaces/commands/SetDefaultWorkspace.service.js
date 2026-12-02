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
exports.SetDefaultWorkspaceService = void 0;
const common_1 = require("@nestjs/common");
const common_2 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const UserTenant_model_1 = require("../../../System/models/UserTenant.model");
const SystemUser_1 = require("../../../System/models/SystemUser");
const TenantModel_1 = require("../../../System/models/TenantModel");
const events_1 = require("../../../../common/events/events");
let SetDefaultWorkspaceService = class SetDefaultWorkspaceService {
    constructor(userTenantModel, systemUserModel, tenantModel, eventEmitter) {
        this.userTenantModel = userTenantModel;
        this.systemUserModel = systemUserModel;
        this.tenantModel = tenantModel;
        this.eventEmitter = eventEmitter;
    }
    async setDefaultWorkspace(userId, organizationId) {
        const tenant = await this.tenantModel
            .query()
            .where('organization_id', organizationId)
            .first();
        if (!tenant) {
            throw new common_1.NotFoundException('Organization not found');
        }
        const membership = await this.userTenantModel
            .query()
            .where('userId', userId)
            .where('tenantId', tenant.id)
            .first();
        if (!membership) {
            throw new common_1.NotFoundException('User does not belong to this organization');
        }
        await this.systemUserModel
            .query()
            .where('id', userId)
            .patch({ defaultTenantId: tenant.id });
        await this.eventEmitter.emitAsync(events_1.events.workspace.setDefault, {
            tenantId: tenant.id,
            organizationId,
            userId,
        });
    }
};
exports.SetDefaultWorkspaceService = SetDefaultWorkspaceService;
exports.SetDefaultWorkspaceService = SetDefaultWorkspaceService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_2.Inject)(UserTenant_model_1.UserTenant.name)),
    __param(1, (0, common_2.Inject)(SystemUser_1.SystemUser.name)),
    __param(2, (0, common_2.Inject)(TenantModel_1.TenantModel.name)),
    __metadata("design:paramtypes", [Object, Object, Object, event_emitter_1.EventEmitter2])
], SetDefaultWorkspaceService);
//# sourceMappingURL=SetDefaultWorkspace.service.js.map