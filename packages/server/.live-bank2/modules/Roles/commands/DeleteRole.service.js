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
exports.DeleteRoleService = void 0;
const Role_model_1 = require("../models/Role.model");
const RolePermission_model_1 = require("../models/RolePermission.model");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const common_1 = require("@nestjs/common");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const Roles_utils_1 = require("../Roles.utils");
const TenantUser_model_1 = require("../../Tenancy/TenancyModels/models/TenantUser.model");
const ServiceError_1 = require("../../Items/ServiceError");
const constants_1 = require("../constants");
let DeleteRoleService = class DeleteRoleService {
    constructor(uow, eventPublisher, roleModel, rolePermissionModel, tenantUserModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.roleModel = roleModel;
        this.rolePermissionModel = rolePermissionModel;
        this.tenantUserModel = tenantUserModel;
        this.validateRoleNotAssociatedToUser = async (roleId) => {
            const userAssociatedRole = await this.tenantUserModel()
                .query()
                .where('roleId', roleId);
            if (userAssociatedRole.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.CANNT_DELETE_ROLE_ASSOCIATED_TO_USERS);
            }
        };
    }
    async deleteRole(roleId) {
        const oldRole = await this.roleModel()
            .query()
            .findById(roleId)
            .throwIfNotFound();
        (0, Roles_utils_1.validateRoleNotPredefined)(oldRole);
        await this.validateRoleNotAssociatedToUser(roleId);
        return this.uow.withTransaction(async (trx) => {
            await this.rolePermissionModel()
                .query(trx)
                .where('roleId', roleId)
                .delete();
            await this.roleModel().query(trx).findById(roleId).delete();
            await this.eventPublisher.emitAsync(events_1.events.roles.onDeleted, {
                oldRole,
                roleId,
                trx,
            });
        });
    }
};
exports.DeleteRoleService = DeleteRoleService;
exports.DeleteRoleService = DeleteRoleService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Role_model_1.Role.name)),
    __param(3, (0, common_1.Inject)(RolePermission_model_1.RolePermission.name)),
    __param(4, (0, common_1.Inject)(TenantUser_model_1.TenantUser.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function, Function, Function])
], DeleteRoleService);
//# sourceMappingURL=DeleteRole.service.js.map