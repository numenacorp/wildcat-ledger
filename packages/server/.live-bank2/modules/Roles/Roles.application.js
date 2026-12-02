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
exports.RolesApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateRole_service_1 = require("./commands/CreateRole.service");
const DeleteRole_service_1 = require("./commands/DeleteRole.service");
const EditRole_service_1 = require("./commands/EditRole.service");
const GetRole_service_1 = require("./queries/GetRole.service");
const GetRoles_service_1 = require("./queries/GetRoles.service");
const RolePermissionsSchema_1 = require("./queries/RolePermissionsSchema");
let RolesApplication = class RolesApplication {
    constructor(createRoleService, editRoleService, deleteRoleService, getRoleService, getRolesService, getRolePermissionsSchemaService) {
        this.createRoleService = createRoleService;
        this.editRoleService = editRoleService;
        this.deleteRoleService = deleteRoleService;
        this.getRoleService = getRoleService;
        this.getRolesService = getRolesService;
        this.getRolePermissionsSchemaService = getRolePermissionsSchemaService;
    }
    async createRole(createRoleDto) {
        return this.createRoleService.createRole(createRoleDto);
    }
    async editRole(roleId, editRoleDto) {
        return this.editRoleService.editRole(roleId, editRoleDto);
    }
    async deleteRole(roleId) {
        return this.deleteRoleService.deleteRole(roleId);
    }
    async getRole(roleId) {
        return this.getRoleService.getRole(roleId);
    }
    async getRoles() {
        return this.getRolesService.getRoles();
    }
    getRolePermissionsSchema() {
        return this.getRolePermissionsSchemaService.getRolePermissionsSchema();
    }
};
exports.RolesApplication = RolesApplication;
exports.RolesApplication = RolesApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateRole_service_1.CreateRoleService,
        EditRole_service_1.EditRoleService,
        DeleteRole_service_1.DeleteRoleService,
        GetRole_service_1.GetRoleService,
        GetRoles_service_1.GetRolesService,
        RolePermissionsSchema_1.RolePermissionsSchema])
], RolesApplication);
//# sourceMappingURL=Roles.application.js.map