"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RolesModule = void 0;
const common_1 = require("@nestjs/common");
const CreateRole_service_1 = require("./commands/CreateRole.service");
const EditRole_service_1 = require("./commands/EditRole.service");
const DeleteRole_service_1 = require("./commands/DeleteRole.service");
const GetRole_service_1 = require("./queries/GetRole.service");
const GetRoles_service_1 = require("./queries/GetRoles.service");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const Role_model_1 = require("./models/Role.model");
const RolePermission_model_1 = require("./models/RolePermission.model");
const Roles_controller_1 = require("./Roles.controller");
const Roles_application_1 = require("./Roles.application");
const RolePermissionsSchema_1 = require("./queries/RolePermissionsSchema");
const Authorization_guard_1 = require("./Authorization.guard");
const Permission_guard_1 = require("./Permission.guard");
const PurgeTenantAbilities_subscriber_1 = require("./subscribers/PurgeTenantAbilities.subscriber");
const models = [
    (0, Tenancy_module_1.RegisterTenancyModel)(Role_model_1.Role),
    (0, Tenancy_module_1.RegisterTenancyModel)(RolePermission_model_1.RolePermission),
];
let RolesModule = class RolesModule {
};
exports.RolesModule = RolesModule;
exports.RolesModule = RolesModule = __decorate([
    (0, common_1.Module)({
        imports: [...models],
        providers: [
            CreateRole_service_1.CreateRoleService,
            EditRole_service_1.EditRoleService,
            DeleteRole_service_1.DeleteRoleService,
            GetRole_service_1.GetRoleService,
            GetRoles_service_1.GetRolesService,
            Roles_application_1.RolesApplication,
            RolePermissionsSchema_1.RolePermissionsSchema,
            Authorization_guard_1.AuthorizationGuard,
            Permission_guard_1.PermissionGuard,
            PurgeTenantAbilities_subscriber_1.PurgeTenantAbilitiesSubscriber,
        ],
        controllers: [Roles_controller_1.RolesController],
        exports: [...models, Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard],
    })
], RolesModule);
//# sourceMappingURL=Roles.module.js.map