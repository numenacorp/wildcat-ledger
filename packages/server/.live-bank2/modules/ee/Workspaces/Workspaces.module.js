"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkspacesModule = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const Workspaces_controller_1 = require("./Workspaces.controller");
const CreateWorkspace_service_1 = require("./commands/CreateWorkspace.service");
const DeleteWorkspace_service_1 = require("./commands/DeleteWorkspace.service");
const DeleteWorkspaceJob_service_1 = require("./commands/DeleteWorkspaceJob.service");
const InactivateWorkspace_service_1 = require("./commands/InactivateWorkspace.service");
const SetDefaultWorkspace_service_1 = require("./commands/SetDefaultWorkspace.service");
const GetWorkspaces_service_1 = require("./queries/GetWorkspaces.service");
const GetWorkspaceBuildJob_service_1 = require("./queries/GetWorkspaceBuildJob.service");
const CreateUserTenantOnSignup_subscriber_1 = require("./subscribers/CreateUserTenantOnSignup.subscriber");
const WorkspaceCreated_subscriber_1 = require("./subscribers/WorkspaceCreated.subscriber");
const DeleteWorkspace_processor_1 = require("./processors/DeleteWorkspace.processor");
const Organization_types_1 = require("../../Organization/Organization.types");
const Workspaces_types_1 = require("./Workspaces.types");
const Organization_module_1 = require("../../Organization/Organization.module");
const SystemModels_module_1 = require("../../System/SystemModels/SystemModels.module");
const UserTenant_model_1 = require("../../System/models/UserTenant.model");
const SystemUser_1 = require("../../System/models/SystemUser");
const TenantModel_1 = require("../../System/models/TenantModel");
const TenantDBManager_module_1 = require("../../TenantDBManager/TenantDBManager.module");
const GetBuildOrganizationJob_service_1 = require("../../Organization/commands/GetBuildOrganizationJob.service");
const Tenant_repository_1 = require("../../System/repositories/Tenant.repository");
const Socket_module_1 = require("../../Socket/Socket.module");
const S3_module_1 = require("../../S3/S3.module");
const WorkspaceDeleted_subscriber_1 = require("./subscribers/WorkspaceDeleted.subscriber");
const WorkspacesFinancials_service_1 = require("./queries/WorkspacesFinancials.service");
const AnalyticsCore_module_1 = require("../../Analytics/AnalyticsCore.module");
let WorkspacesModule = class WorkspacesModule {
};
exports.WorkspacesModule = WorkspacesModule;
exports.WorkspacesModule = WorkspacesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            bullmq_1.BullModule.registerQueue({ name: Organization_types_1.OrganizationBuildQueue }, { name: Workspaces_types_1.DeleteWorkspaceQueue }),
            TenantDBManager_module_1.TenantDBManagerModule,
            Organization_module_1.OrganizationModule,
            Socket_module_1.SocketModule,
            S3_module_1.S3Module,
            AnalyticsCore_module_1.AnalyticsCoreModule,
        ],
        controllers: [Workspaces_controller_1.WorkspacesController],
        providers: [
            (0, SystemModels_module_1.InjectSystemModel)(UserTenant_model_1.UserTenant),
            (0, SystemModels_module_1.InjectSystemModel)(SystemUser_1.SystemUser),
            (0, SystemModels_module_1.InjectSystemModel)(TenantModel_1.TenantModel),
            Tenant_repository_1.TenantRepository,
            CreateWorkspace_service_1.CreateWorkspaceService,
            DeleteWorkspace_service_1.DeleteWorkspaceService,
            DeleteWorkspaceJob_service_1.DeleteWorkspaceJobService,
            InactivateWorkspace_service_1.InactivateWorkspaceService,
            SetDefaultWorkspace_service_1.SetDefaultWorkspaceService,
            GetWorkspaces_service_1.GetWorkspacesService,
            GetWorkspaceBuildJob_service_1.GetWorkspaceBuildJobService,
            WorkspacesFinancials_service_1.WorkspacesFinancialsService,
            CreateUserTenantOnSignup_subscriber_1.CreateUserTenantOnSignupSubscriber,
            WorkspaceCreated_subscriber_1.WorkspaceCreatedSubscriber,
            WorkspaceDeleted_subscriber_1.WorkspaceDeletedSubscriber,
            GetBuildOrganizationJob_service_1.GetBuildOrganizationBuildJob,
            DeleteWorkspace_processor_1.DeleteWorkspaceProcessor,
        ],
    })
], WorkspacesModule);
//# sourceMappingURL=Workspaces.module.js.map