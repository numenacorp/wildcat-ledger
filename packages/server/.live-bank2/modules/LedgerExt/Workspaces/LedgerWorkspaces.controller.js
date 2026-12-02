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
exports.LedgerWorkspacesController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const nestjs_cls_1 = require("nestjs-cls");
const TenancyGlobal_guard_1 = require("../../Tenancy/TenancyGlobal.guard");
const EnsureUserVerified_guard_1 = require("../../Auth/guards/EnsureUserVerified.guard");
const EnsureTenantIsInitialized_guard_1 = require("../../Tenancy/EnsureTenantIsInitialized.guard");
const EnsureTenantIsSeeded_guards_1 = require("../../Tenancy/EnsureTenantIsSeeded.guards");
const TenancyInitializeModels_guard_1 = require("../../Tenancy/TenancyInitializeModels.guard");
const OpaqueKeys_1 = require("../../../common/decorators/OpaqueKeys");
const LedgerWorkspaces_service_1 = require("./LedgerWorkspaces.service");
const LedgerWorkspace_dto_1 = require("./LedgerWorkspace.dto");
let LedgerWorkspacesController = class LedgerWorkspacesController {
    constructor(workspaces, cls) {
        this.workspaces = workspaces;
        this.cls = cls;
    }
    get userId() {
        return this.cls.get('userId');
    }
    async create(dto, response) {
        const { workspace, created } = await this.workspaces.create(this.userId, dto);
        response.status(created ? 201 : 200);
        return { data: workspace };
    }
    list(externalId, page, pageSize) {
        return this.workspaces.list(this.userId, {
            externalId,
            page: Number(page),
            pageSize: Number(pageSize),
        });
    }
    async get(id) {
        return { data: await this.workspaces.get(this.userId, Number(id)) };
    }
    async update(id, dto) {
        return { data: await this.workspaces.update(this.userId, Number(id), dto) };
    }
    async inactivate(id) {
        return { data: await this.workspaces.inactivate(this.userId, Number(id)) };
    }
    async activate(id) {
        return { data: await this.workspaces.activate(this.userId, Number(id)) };
    }
    async delete(id) {
        await this.workspaces.delete(this.userId, Number(id));
        return { data: { id: Number(id), deleted: true } };
    }
};
exports.LedgerWorkspacesController = LedgerWorkspacesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Create a workspace with its chart of accounts, or return the one carrying the external id',
    }),
    (0, swagger_1.ApiResponse)({ status: 201, type: LedgerWorkspace_dto_1.LedgerWorkspaceResponseDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'A workspace with this external id already existed',
        type: LedgerWorkspace_dto_1.LedgerWorkspaceResponseDto,
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [LedgerWorkspace_dto_1.CreateLedgerWorkspaceDto, Object]),
    __metadata("design:returntype", Promise)
], LedgerWorkspacesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List workspaces, optionally by external id' }),
    __param(0, (0, common_1.Query)('externalId')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('pageSize')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], LedgerWorkspacesController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieve a workspace' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerWorkspacesController.prototype, "get", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Update a workspace' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, LedgerWorkspace_dto_1.UpdateLedgerWorkspaceDto]),
    __metadata("design:returntype", Promise)
], LedgerWorkspacesController.prototype, "update", null);
__decorate([
    (0, common_1.Put)(':id/inactivate'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Inactivate a workspace' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerWorkspacesController.prototype, "inactivate", null);
__decorate([
    (0, common_1.Put)(':id/activate'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Reactivate a workspace' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerWorkspacesController.prototype, "activate", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a workspace and its books' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], LedgerWorkspacesController.prototype, "delete", null);
exports.LedgerWorkspacesController = LedgerWorkspacesController = __decorate([
    (0, swagger_1.ApiTags)('Ledger: Workspaces'),
    (0, common_1.Controller)('ledger/workspaces'),
    (0, OpaqueKeys_1.OpaqueKeys)('metadata'),
    (0, TenancyGlobal_guard_1.TenantAgnosticRoute)(),
    (0, EnsureUserVerified_guard_1.IgnoreUserVerifiedRoute)(),
    (0, EnsureTenantIsInitialized_guard_1.IgnoreTenantInitializedRoute)(),
    (0, EnsureTenantIsSeeded_guards_1.IgnoreTenantSeededRoute)(),
    (0, TenancyInitializeModels_guard_1.IgnoreTenantModelsInitialize)(),
    __metadata("design:paramtypes", [LedgerWorkspaces_service_1.LedgerWorkspacesService,
        nestjs_cls_1.ClsService])
], LedgerWorkspacesController);
//# sourceMappingURL=LedgerWorkspaces.controller.js.map