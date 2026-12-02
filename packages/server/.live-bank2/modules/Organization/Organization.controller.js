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
exports.OrganizationController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const throttler_1 = require("@nestjs/throttler");
const BuildOrganization_service_1 = require("./commands/BuildOrganization.service");
const Organization_dto_1 = require("./dtos/Organization.dto");
const GetCurrentOrganization_service_1 = require("./queries/GetCurrentOrganization.service");
const UpdateOrganization_service_1 = require("./commands/UpdateOrganization.service");
const EnsureTenantIsInitialized_guard_1 = require("../Tenancy/EnsureTenantIsInitialized.guard");
const EnsureTenantIsSeeded_guards_1 = require("../Tenancy/EnsureTenantIsSeeded.guards");
const TenancyInitializeModels_guard_1 = require("../Tenancy/TenancyInitializeModels.guard");
const EnsureUserVerified_guard_1 = require("../Auth/guards/EnsureUserVerified.guard");
const GetBuildOrganizationJob_service_1 = require("./commands/GetBuildOrganizationJob.service");
const OrganizationBaseCurrencyLocking_service_1 = require("./Organization/OrganizationBaseCurrencyLocking.service");
const Organization_swagger_1 = require("./Organization.swagger");
const GetCurrentOrganizationResponse_dto_1 = require("./dtos/GetCurrentOrganizationResponse.dto");
const OrganizationBuildJobResponse_dto_1 = require("./dtos/OrganizationBuildJobResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const SkipSubscriptionCheck_decorator_1 = require("../Subscription/decorators/SkipSubscriptionCheck.decorator");
const OrgBaseCurrencyMutateAbilitiesResponse_dto_1 = require("./dtos/OrgBaseCurrencyMutateAbilitiesResponse.dto");
let OrganizationController = class OrganizationController {
    constructor(buildOrganizationService, getCurrentOrgService, updateOrganizationService, getBuildOrganizationJobService, orgBaseCurrencyLockingService) {
        this.buildOrganizationService = buildOrganizationService;
        this.getCurrentOrgService = getCurrentOrgService;
        this.updateOrganizationService = updateOrganizationService;
        this.getBuildOrganizationJobService = getBuildOrganizationJobService;
        this.orgBaseCurrencyLockingService = orgBaseCurrencyLockingService;
    }
    async build(buildDTO) {
        const result = await this.buildOrganizationService.buildRunJob(buildDTO);
        return {
            type: 'success',
            code: 'ORGANIZATION.DATABASE.INITIALIZED',
            message: 'The organization database has been initialized.',
            data: result,
        };
    }
    async buildJob(buildJobId) {
        return this.getBuildOrganizationJobService.getJobDetails(buildJobId);
    }
    async currentOrganization() {
        const organization = await this.getCurrentOrgService.getCurrentOrganization();
        return organization;
    }
    async baseCurrencyMutate() {
        const abilities = await this.orgBaseCurrencyLockingService.baseCurrencyMutateLocks();
        return { abilities };
    }
    async updateOrganization(updateDTO) {
        await this.updateOrganizationService.execute(updateDTO);
        return {
            code: 200,
            message: 'Organization information has been updated successfully.',
        };
    }
};
exports.OrganizationController = OrganizationController;
__decorate([
    (0, common_1.Post)('build'),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Build organization database' }),
    (0, swagger_1.ApiBody)({ type: Organization_dto_1.BuildOrganizationDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The organization database has been initialized',
        example: Organization_swagger_1.OrganizationBuildResponseExample,
    }),
    (0, swagger_1.ApiResponse)({
        status: 500,
        example: Organization_swagger_1.OrganizationBuiltResponseExample,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Organization_dto_1.BuildOrganizationDto]),
    __metadata("design:returntype", Promise)
], OrganizationController.prototype, "build", null);
__decorate([
    (0, common_1.Get)('build/:buildJobId'),
    (0, throttler_1.Throttle)({ default: { limit: 300, ttl: 60000 } }),
    (0, swagger_1.ApiParam)({
        name: 'buildJobId',
        required: true,
        type: Number,
        description: 'The build job id',
    }),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Gets the organization build job details' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns the organization build job details',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(OrganizationBuildJobResponse_dto_1.OrganizationBuildJobResponseDto),
        },
    }),
    __param(0, (0, common_1.Param)('buildJobId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], OrganizationController.prototype, "buildJob", null);
__decorate([
    (0, common_1.Get)('current'),
    (0, common_1.HttpCode)(200),
    (0, EnsureUserVerified_guard_1.IgnoreUserVerifiedRoute)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get current organization' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns the current organization',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(GetCurrentOrganizationResponse_dto_1.GetCurrentOrganizationResponseDto),
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], OrganizationController.prototype, "currentOrganization", null);
__decorate([
    (0, common_1.Get)('base-currency-mutate'),
    (0, swagger_1.ApiOperation)({
        summary: 'Retrieves the base currency mutation lock abilities.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The base currency mutation abilities.',
        schema: { $ref: (0, swagger_1.getSchemaPath)(OrgBaseCurrencyMutateAbilitiesResponse_dto_1.OrgBaseCurrencyMutateAbilitiesResponseDto) },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], OrganizationController.prototype, "baseCurrencyMutate", null);
__decorate([
    (0, common_1.Put)(),
    (0, common_1.HttpCode)(200),
    (0, swagger_1.ApiOperation)({ summary: 'Update organization information' }),
    (0, swagger_1.ApiBody)({ type: Organization_dto_1.UpdateOrganizationDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Organization information has been updated successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Organization_dto_1.UpdateOrganizationDto]),
    __metadata("design:returntype", Promise)
], OrganizationController.prototype, "updateOrganization", null);
exports.OrganizationController = OrganizationController = __decorate([
    (0, swagger_1.ApiTags)('Organization'),
    (0, common_1.Controller)('organization'),
    (0, EnsureTenantIsInitialized_guard_1.IgnoreTenantInitializedRoute)(),
    (0, EnsureTenantIsSeeded_guards_1.IgnoreTenantSeededRoute)(),
    (0, TenancyInitializeModels_guard_1.IgnoreTenantModelsInitialize)(),
    (0, SkipSubscriptionCheck_decorator_1.SkipSubscriptionCheck)(),
    (0, swagger_1.ApiExtraModels)(GetCurrentOrganizationResponse_dto_1.GetCurrentOrganizationResponseDto),
    (0, swagger_1.ApiExtraModels)(OrganizationBuildJobResponse_dto_1.OrganizationBuildJobResponseDto),
    (0, swagger_1.ApiExtraModels)(OrgBaseCurrencyMutateAbilitiesResponse_dto_1.OrgBaseCurrencyMutateAbilitiesResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [BuildOrganization_service_1.BuildOrganizationService,
        GetCurrentOrganization_service_1.GetCurrentOrganizationService,
        UpdateOrganization_service_1.UpdateOrganizationService,
        GetBuildOrganizationJob_service_1.GetBuildOrganizationBuildJob,
        OrganizationBaseCurrencyLocking_service_1.OrganizationBaseCurrencyLocking])
], OrganizationController);
//# sourceMappingURL=Organization.controller.js.map