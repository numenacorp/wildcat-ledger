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
exports.SyncSystemUserToTenantService = void 0;
const common_1 = require("@nestjs/common");
const Role_model_1 = require("../../Roles/models/Role.model");
const SystemUser_1 = require("../../System/models/SystemUser");
const TenantUser_model_1 = require("../../Tenancy/TenancyModels/models/TenantUser.model");
let SyncSystemUserToTenantService = class SyncSystemUserToTenantService {
    constructor(tenantUserModel, roleModel, systemUserModel) {
        this.tenantUserModel = tenantUserModel;
        this.roleModel = roleModel;
        this.systemUserModel = systemUserModel;
    }
    async syncSystemUserToTenant(systemUserId) {
        const adminRole = await this.roleModel().query().findOne('slug', 'admin');
        const systemUser = await this.systemUserModel
            .query()
            .findById(systemUserId);
        await this.tenantUserModel()
            .query()
            .insert({
            firstName: systemUser.firstName,
            lastName: systemUser.lastName,
            email: systemUser.email,
            active: systemUser.active,
            inviteAcceptedAt: new Date(systemUser.inviteAcceptedAt),
            systemUserId: systemUser.id,
            roleId: adminRole.id,
        });
    }
};
exports.SyncSystemUserToTenantService = SyncSystemUserToTenantService;
exports.SyncSystemUserToTenantService = SyncSystemUserToTenantService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(TenantUser_model_1.TenantUser.name)),
    __param(1, (0, common_1.Inject)(Role_model_1.Role.name)),
    __param(2, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __metadata("design:paramtypes", [Function, Function, Object])
], SyncSystemUserToTenantService);
//# sourceMappingURL=SyncSystemUserToTenant.service.js.map