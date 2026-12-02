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
exports.WorkspacesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const nestjs_cls_1 = require("nestjs-cls");
const TenancyGlobal_guard_1 = require("../../Tenancy/TenancyGlobal.guard");
const EnsureUserVerified_guard_1 = require("../../Auth/guards/EnsureUserVerified.guard");
const EnsureTenantIsInitialized_guard_1 = require("../../Tenancy/EnsureTenantIsInitialized.guard");
const EnsureTenantIsSeeded_guards_1 = require("../../Tenancy/EnsureTenantIsSeeded.guards");
const TenancyInitializeModels_guard_1 = require("../../Tenancy/TenancyInitializeModels.guard");
const CreateWorkspace_service_1 = require("./commands/CreateWorkspace.service");
const DeleteWorkspace_service_1 = require("./commands/DeleteWorkspace.service");
const DeleteWorkspaceJob_service_1 = require("./commands/DeleteWorkspaceJob.service");
const InactivateWorkspace_service_1 = require("./commands/InactivateWorkspace.service");
const SetDefaultWorkspace_service_1 = require("./commands/SetDefaultWorkspace.service");
const GetWorkspaces_service_1 = require("./queries/GetWorkspaces.service");
const GetWorkspaceBuildJob_service_1 = require("./queries/GetWorkspaceBuildJob.service");
const CreateWorkspace_dto_1 = require("./dtos/CreateWorkspace.dto");
const SetDefaultWorkspace_dto_1 = require("./dtos/SetDefaultWorkspace.dto");
const WorkspaceResponse_dto_1 = require("./dtos/WorkspaceResponse.dto");
const WorkspaceBuildJobResponse_dto_1 = require("./dtos/WorkspaceBuildJobResponse.dto");
const ServiceError_1 = require("../../Items/ServiceError");
const Workspaces_constants_1 = require("./Workspaces.constants");
let WorkspacesController = class WorkspacesController {
    constructor(createWorkspaceService, deleteWorkspaceService, deleteWorkspaceJobService, inactivateWorkspaceService, setDefaultWorkspaceService, getWorkspacesService, getWorkspaceBuildJobService, cls) {
        this.createWorkspaceService = createWorkspaceService;
        this.deleteWorkspaceService = deleteWorkspaceService;
        this.deleteWorkspaceJobService = deleteWorkspaceJobService;
        this.inactivateWorkspaceService = inactivateWorkspaceService;
        this.setDefaultWorkspaceService = setDefaultWorkspaceService;
        this.getWorkspacesService = getWorkspacesService;
        this.getWorkspaceBuildJobService = getWorkspaceBuildJobService;
        this.cls = cls;
    }
    async listWorkspaces(includeInactive, currentOrganizationId) {
        const userId = this.cls.get('userId');
        return this.getWorkspacesService.getWorkspaces(userId, includeInactive === 'true', currentOrganizationId);
    }
    async createWorkspace(dto) {
        const userId = this.cls.get('userId');
        return this.createWorkspaceService.createWorkspace(userId, dto);
    }
    async deleteWorkspace(organizationId) {
        const userId = this.cls.get('userId');
        const currentOrganizationId = this.cls.get('organizationId');
        if (organizationId === currentOrganizationId) {
            throw new ServiceError_1.ServiceError(Workspaces_constants_1.WorkspacesError.CANNOT_DELETE_CURRENT_ORGANIZATION, 'Cannot delete the current organization');
        }
        return this.deleteWorkspaceJobService.initiateDelete(userId, organizationId);
    }
    async inactivateWorkspace(organizationId) {
        const userId = this.cls.get('userId');
        return this.inactivateWorkspaceService.inactivateWorkspace(userId, organizationId);
    }
    async activateWorkspace(organizationId) {
        const userId = this.cls.get('userId');
        return this.inactivateWorkspaceService.activateWorkspace(userId, organizationId);
    }
    async buildJobStatus(buildJobId) {
        return this.getWorkspaceBuildJobService.getJobDetails(buildJobId);
    }
    async setDefaultWorkspace(dto) {
        const userId = this.cls.get('userId');
        return this.setDefaultWorkspaceService.setDefaultWorkspace(userId, dto.organizationId);
    }
};
exports.WorkspacesController = WorkspacesController;
__decorate([
    (0, common_1.Get)(),
    (0, TenancyGlobal_guard_1.TenantAgnosticRoute)(),
    (0, EnsureUserVerified_guard_1.IgnoreUserVerifiedRoute)(),
    (0, swagger_1.ApiOperation)({
        summary: 'List workspaces the authenticated user belongs to',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns the list of workspaces',
        schema: {
            type: 'array',
            items: { $ref: (0, swagger_1.getSchemaPath)(WorkspaceResponse_dto_1.WorkspaceDto) },
        },
    }),
    __param(0, (0, common_1.Query)('includeInactive')),
    __param(1, (0, common_1.Query)('currentOrganizationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], WorkspacesController.prototype, "listWorkspaces", null);
__decorate([
    (0, common_1.Post)(),
    (0, TenancyGlobal_guard_1.TenantAgnosticRoute)(),
    (0, EnsureUserVerified_guard_1.IgnoreUserVerifiedRoute)(),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new workspace' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns the created workspace details',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(WorkspaceResponse_dto_1.CreateWorkspaceResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateWorkspace_dto_1.CreateWorkspaceDto]),
    __metadata("design:returntype", Promise)
], WorkspacesController.prototype, "createWorkspace", null);
__decorate([
    (0, common_1.Delete)(':organizationId'),
    (0, EnsureTenantIsInitialized_guard_1.IgnoreTenantInitializedRoute)(),
    (0, EnsureTenantIsSeeded_guards_1.IgnoreTenantSeededRoute)(),
    (0, TenancyInitializeModels_guard_1.IgnoreTenantModelsInitialize)(),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a workspace (owner only)' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Workspace deletion initiated successfully',
        schema: {
            properties: {
                jobId: { type: 'string' },
                organizationId: { type: 'string' },
            },
        },
    }),
    __param(0, (0, common_1.Param)('organizationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WorkspacesController.prototype, "deleteWorkspace", null);
__decorate([
    (0, common_1.Put)(':organizationId/inactivate'),
    (0, EnsureTenantIsInitialized_guard_1.IgnoreTenantInitializedRoute)(),
    (0, EnsureTenantIsSeeded_guards_1.IgnoreTenantSeededRoute)(),
    (0, TenancyInitializeModels_guard_1.IgnoreTenantModelsInitialize)(),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Inactivate a workspace (owner only)' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Workspace inactivated successfully',
    }),
    __param(0, (0, common_1.Param)('organizationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WorkspacesController.prototype, "inactivateWorkspace", null);
__decorate([
    (0, common_1.Put)(':organizationId/activate'),
    (0, EnsureTenantIsInitialized_guard_1.IgnoreTenantInitializedRoute)(),
    (0, EnsureTenantIsSeeded_guards_1.IgnoreTenantSeededRoute)(),
    (0, TenancyInitializeModels_guard_1.IgnoreTenantModelsInitialize)(),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Reactivate a workspace (owner only)' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Workspace reactivated successfully',
    }),
    __param(0, (0, common_1.Param)('organizationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WorkspacesController.prototype, "activateWorkspace", null);
__decorate([
    (0, common_1.Get)('build/:buildJobId'),
    (0, TenancyGlobal_guard_1.TenantAgnosticRoute)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get workspace build job status' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns the workspace build job details',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(WorkspaceBuildJobResponse_dto_1.WorkspaceBuildJobResponseDto),
        },
    }),
    __param(0, (0, common_1.Param)('buildJobId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], WorkspacesController.prototype, "buildJobStatus", null);
__decorate([
    (0, common_1.Put)('default'),
    (0, TenancyGlobal_guard_1.TenantAgnosticRoute)(),
    (0, EnsureUserVerified_guard_1.IgnoreUserVerifiedRoute)(),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Set default workspace' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Default workspace set successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [SetDefaultWorkspace_dto_1.SetDefaultWorkspaceDto]),
    __metadata("design:returntype", Promise)
], WorkspacesController.prototype, "setDefaultWorkspace", null);
exports.WorkspacesController = WorkspacesController = __decorate([
    (0, swagger_1.ApiTags)('Workspaces'),
    (0, common_1.Controller)('workspaces'),
    (0, swagger_1.ApiExtraModels)(WorkspaceResponse_dto_1.WorkspaceDto, WorkspaceResponse_dto_1.CreateWorkspaceResponseDto, WorkspaceBuildJobResponse_dto_1.WorkspaceBuildJobResponseDto),
    __metadata("design:paramtypes", [CreateWorkspace_service_1.CreateWorkspaceService,
        DeleteWorkspace_service_1.DeleteWorkspaceService,
        DeleteWorkspaceJob_service_1.DeleteWorkspaceJobService,
        InactivateWorkspace_service_1.InactivateWorkspaceService,
        SetDefaultWorkspace_service_1.SetDefaultWorkspaceService,
        GetWorkspaces_service_1.GetWorkspacesService,
        GetWorkspaceBuildJob_service_1.GetWorkspaceBuildJobService,
        nestjs_cls_1.ClsService])
], WorkspacesController);
//# sourceMappingURL=Workspaces.controller.js.map