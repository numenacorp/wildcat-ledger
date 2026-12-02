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
exports.GetWorkspacesService = void 0;
const common_1 = require("@nestjs/common");
const client_s3_1 = require("@aws-sdk/client-s3");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
const config_1 = require("@nestjs/config");
const UserTenant_model_1 = require("../../../System/models/UserTenant.model");
const SystemUser_1 = require("../../../System/models/SystemUser");
const WorkspaceTransformer_1 = require("../transformers/WorkspaceTransformer");
const TransformerInjectable_service_1 = require("../../../Transformer/TransformerInjectable.service");
const S3_module_1 = require("../../../S3/S3.module");
const WorkspacesFinancials_service_1 = require("./WorkspacesFinancials.service");
let GetWorkspacesService = class GetWorkspacesService {
    constructor(userTenantModel, systemUserModel, transformer, s3Client, configService, workspacesFinancials) {
        this.userTenantModel = userTenantModel;
        this.systemUserModel = systemUserModel;
        this.transformer = transformer;
        this.s3Client = s3Client;
        this.configService = configService;
        this.workspacesFinancials = workspacesFinancials;
    }
    async getPresignedUrl(key) {
        const config = this.configService.get('s3');
        const command = new client_s3_1.GetObjectCommand({
            Bucket: config.bucket,
            Key: key,
        });
        return (0, s3_request_presigner_1.getSignedUrl)(this.s3Client, command, { expiresIn: 300 });
    }
    async getWorkspaces(userId, includeInactive = false, currentOrganizationId) {
        const memberships = await this.userTenantModel
            .query()
            .where('userId', userId)
            .withGraphFetched('tenant.metadata');
        const user = await this.systemUserModel
            .query()
            .select('defaultTenantId')
            .where('id', userId)
            .first();
        const defaultTenantId = user?.defaultTenantId;
        const logoUris = {};
        const logoPromises = memberships
            .filter((m) => m.tenant?.metadata?.logoKey)
            .map(async (membership) => {
            const logoKey = membership.tenant.metadata.logoKey;
            const orgId = membership.tenant.organizationId;
            try {
                const logoUri = await this.getPresignedUrl(logoKey);
                logoUris[orgId] = logoUri;
            }
            catch {
            }
        });
        await Promise.all(logoPromises);
        const financialTotals = await this.getFinancialTotals(memberships);
        return this.transformer.transform(memberships, new WorkspaceTransformer_1.WorkspaceTransformer(), {
            defaultTenantId,
            includeInactive,
            currentOrganizationId,
            logoUris,
            financialTotals,
        });
    }
    async getFinancialTotals(memberships) {
        const organizationIds = memberships
            .map((membership) => membership.tenant)
            .filter((tenant) => tenant &&
            tenant.isReady &&
            !tenant.isBuildRunning &&
            !tenant.isDeleting &&
            tenant.isActive)
            .map((tenant) => tenant.organizationId);
        if (organizationIds.length === 0) {
            return new Map();
        }
        return this.workspacesFinancials.getTotals(organizationIds);
    }
};
exports.GetWorkspacesService = GetWorkspacesService;
exports.GetWorkspacesService = GetWorkspacesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(UserTenant_model_1.UserTenant.name)),
    __param(1, (0, common_1.Inject)(SystemUser_1.SystemUser.name)),
    __param(3, (0, common_1.Inject)(S3_module_1.S3_CLIENT)),
    __metadata("design:paramtypes", [Object, Object, TransformerInjectable_service_1.TransformerInjectable,
        client_s3_1.S3Client,
        config_1.ConfigService,
        WorkspacesFinancials_service_1.WorkspacesFinancialsService])
], GetWorkspacesService);
//# sourceMappingURL=GetWorkspaces.service.js.map