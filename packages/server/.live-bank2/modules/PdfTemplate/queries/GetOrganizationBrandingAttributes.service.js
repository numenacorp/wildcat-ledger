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
exports.GetOrganizationBrandingAttributesService = void 0;
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const GetAttachmentPresignedUrl_1 = require("../../Attachments/GetAttachmentPresignedUrl");
let GetOrganizationBrandingAttributesService = class GetOrganizationBrandingAttributesService {
    constructor(tenancyContext, getPresignedUrlService) {
        this.tenancyContext = tenancyContext;
        this.getPresignedUrlService = getPresignedUrlService;
    }
    async execute() {
        const tenant = await this.tenancyContext.getTenant(true);
        const tenantMetadata = tenant.metadata;
        const companyName = tenantMetadata?.name;
        const primaryColor = tenantMetadata?.primaryColor;
        const companyLogoKey = tenantMetadata?.logoKey;
        const companyAddress = tenantMetadata?.addressTextFormatted;
        let companyLogoUri = null;
        if (companyLogoKey) {
            try {
                companyLogoUri =
                    await this.getPresignedUrlService.getPresignedUrl(companyLogoKey);
            }
            catch {
                companyLogoUri = null;
            }
        }
        return {
            companyName,
            companyAddress,
            companyLogoUri: companyLogoUri ?? undefined,
            companyLogoKey,
            primaryColor,
        };
    }
};
exports.GetOrganizationBrandingAttributesService = GetOrganizationBrandingAttributesService;
exports.GetOrganizationBrandingAttributesService = GetOrganizationBrandingAttributesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext,
        GetAttachmentPresignedUrl_1.GetAttachmentPresignedUrl])
], GetOrganizationBrandingAttributesService);
//# sourceMappingURL=GetOrganizationBrandingAttributes.service.js.map