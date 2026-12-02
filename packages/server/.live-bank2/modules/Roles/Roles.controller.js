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
exports.RolesController = void 0;
const common_1 = require("@nestjs/common");
const Role_dto_1 = require("./dtos/Role.dto");
const Roles_application_1 = require("./Roles.application");
const swagger_1 = require("@nestjs/swagger");
const RoleResponse_dto_1 = require("./dtos/RoleResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("./RequirePermission.decorator");
const Permission_guard_1 = require("./Permission.guard");
const Authorization_guard_1 = require("./Authorization.guard");
const Roles_types_1 = require("./Roles.types");
const RequireSubscriptionFeature_decorator_1 = require("../Subscription/decorators/RequireSubscriptionFeature.decorator");
const SubscriptionFeatures_1 = require("../Subscription/SubscriptionFeatures");
let RolesController = class RolesController {
    constructor(rolesApp) {
        this.rolesApp = rolesApp;
    }
    async createRole(createRoleDto) {
        const role = await this.rolesApp.createRole(createRoleDto);
        return {
            data: { id: role.id },
            message: 'The role has been created successfully.',
        };
    }
    async editRole(roleId, editRoleDto) {
        const role = await this.rolesApp.editRole(roleId, editRoleDto);
        return {
            data: { id: role.id },
            message: 'The given role has been updated successfully.',
        };
    }
    async deleteRole(roleId) {
        await this.rolesApp.deleteRole(roleId);
        return {
            data: { id: roleId },
            message: 'The given role has been deleted successfully.',
        };
    }
    async getRolePermissionsSchema() {
        const schema = this.rolesApp.getRolePermissionsSchema();
        return schema;
    }
    async getRoles() {
        const roles = await this.rolesApp.getRoles();
        return roles;
    }
    async getRole(roleId) {
        const role = await this.rolesApp.getRole(roleId);
        return role;
    }
};
exports.RolesController = RolesController;
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Roles_types_1.RoleAction.Create, Roles_types_1.AbilitySubject.Role),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new role' }),
    (0, swagger_1.ApiBody)({ type: Role_dto_1.CreateRoleDto }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.OK,
        description: 'Role created successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Role_dto_1.CreateRoleDto]),
    __metadata("design:returntype", Promise)
], RolesController.prototype, "createRole", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Roles_types_1.RoleAction.Edit, Roles_types_1.AbilitySubject.Role),
    (0, swagger_1.ApiOperation)({ summary: 'Edit an existing role' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Role ID' }),
    (0, swagger_1.ApiBody)({ type: Role_dto_1.EditRoleDto }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.OK,
        description: 'Role updated successfully',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Role_dto_1.EditRoleDto]),
    __metadata("design:returntype", Promise)
], RolesController.prototype, "editRole", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Roles_types_1.RoleAction.Delete, Roles_types_1.AbilitySubject.Role),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a role' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Role ID' }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.OK,
        description: 'Role deleted successfully',
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], RolesController.prototype, "deleteRole", null);
__decorate([
    (0, common_1.Get)('permissions/schema'),
    (0, RequirePermission_decorator_1.RequirePermission)(Roles_types_1.RoleAction.View, Roles_types_1.AbilitySubject.Role),
    (0, swagger_1.ApiOperation)({ summary: 'Get role permissions schema' }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.OK,
        description: 'Role permissions schema',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], RolesController.prototype, "getRolePermissionsSchema", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Roles_types_1.RoleAction.View, Roles_types_1.AbilitySubject.Role),
    (0, swagger_1.ApiOperation)({ summary: 'Get all roles' }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.OK,
        description: 'List of all roles',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(RoleResponse_dto_1.RoleResponseDto) },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], RolesController.prototype, "getRoles", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Roles_types_1.RoleAction.View, Roles_types_1.AbilitySubject.Role),
    (0, swagger_1.ApiOperation)({ summary: 'Get a specific role by ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Role ID' }),
    (0, swagger_1.ApiResponse)({
        status: common_1.HttpStatus.OK,
        description: 'Role details',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(RoleResponse_dto_1.RoleResponseDto),
        },
    }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], RolesController.prototype, "getRole", null);
exports.RolesController = RolesController = __decorate([
    (0, swagger_1.ApiTags)('Roles'),
    (0, common_1.Controller)('roles'),
    (0, RequireSubscriptionFeature_decorator_1.RequireSubscriptionFeature)(SubscriptionFeatures_1.SubscriptionFeature.UserRoles),
    (0, swagger_1.ApiExtraModels)(RoleResponse_dto_1.RoleResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [Roles_application_1.RolesApplication])
], RolesController);
//# sourceMappingURL=Roles.controller.js.map