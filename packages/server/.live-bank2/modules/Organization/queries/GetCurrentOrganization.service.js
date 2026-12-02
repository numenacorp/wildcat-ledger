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
exports.GetCurrentOrganizationService = void 0;
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const _utils_1 = require("../Organization/_utils");
const common_1 = require("@nestjs/common");
const GetAttachmentPresignedUrl_1 = require("../../Attachments/GetAttachmentPresignedUrl");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const GetCurrentOrganization_transformer_1 = require("./GetCurrentOrganization.transformer");
let GetCurrentOrganizationService = class GetCurrentOrganizationService {
    constructor(tenancyContext, getPresignedUrlService, transformer) {
        this.tenancyContext = tenancyContext;
        this.getPresignedUrlService = getPresignedUrlService;
        this.transformer = transformer;
    }
    async getCurrentOrganization() {
        const tenant = await this.tenancyContext
            .getTenant()
            .withGraphFetched('subscriptions')
            .withGraphFetched('metadata');
        (0, _utils_1.throwIfTenantNotExists)(tenant);
        const logoUri = tenant.metadata?.logoKey
            ? await this.getPresignedUrlService.getPresignedUrl(tenant.metadata.logoKey)
            : null;
        return await this.transformer.transform(tenant, new GetCurrentOrganization_transformer_1.GetCurrentOrganizationTransformer(), { logoUri });
    }
};
exports.GetCurrentOrganizationService = GetCurrentOrganizationService;
exports.GetCurrentOrganizationService = GetCurrentOrganizationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext,
        GetAttachmentPresignedUrl_1.GetAttachmentPresignedUrl,
        TransformerInjectable_service_1.TransformerInjectable])
], GetCurrentOrganizationService);
//# sourceMappingURL=GetCurrentOrganization.service.js.map