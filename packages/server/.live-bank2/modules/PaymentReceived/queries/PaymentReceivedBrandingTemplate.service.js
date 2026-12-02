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
exports.PaymentReceivedBrandingTemplate = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const GetPdfTemplate_service_1 = require("../../PdfTemplate/queries/GetPdfTemplate.service");
const GetOrganizationBrandingAttributes_service_1 = require("../../PdfTemplate/queries/GetOrganizationBrandingAttributes.service");
const utils_1 = require("../../SaleInvoices/utils");
let PaymentReceivedBrandingTemplate = class PaymentReceivedBrandingTemplate {
    constructor(getPdfTemplateService, getOrgBrandingAttributes) {
        this.getPdfTemplateService = getPdfTemplateService;
        this.getOrgBrandingAttributes = getOrgBrandingAttributes;
    }
    async getPaymentReceivedPdfTemplate(paymentTemplateId) {
        const commonOrgBrandingAttrs = await this.getOrgBrandingAttributes.execute();
        const organizationBrandingAttrs = {
            ...constants_1.defaultPaymentReceivedPdfTemplateAttributes,
            ...commonOrgBrandingAttrs,
        };
        let template = null;
        if (paymentTemplateId != null) {
            try {
                template =
                    await this.getPdfTemplateService.getPdfTemplate(paymentTemplateId);
            }
            catch {
                template = null;
            }
        }
        if (!template) {
            return { attributes: organizationBrandingAttrs };
        }
        const brandingTemplateAttrs = {
            ...template.attributes,
            companyLogoUri: template.companyLogoUri,
        };
        const attributes = (0, utils_1.mergePdfTemplateWithDefaultAttributes)(brandingTemplateAttrs, organizationBrandingAttrs);
        return {
            ...template,
            attributes,
        };
    }
};
exports.PaymentReceivedBrandingTemplate = PaymentReceivedBrandingTemplate;
exports.PaymentReceivedBrandingTemplate = PaymentReceivedBrandingTemplate = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GetPdfTemplate_service_1.GetPdfTemplateService,
        GetOrganizationBrandingAttributes_service_1.GetOrganizationBrandingAttributesService])
], PaymentReceivedBrandingTemplate);
//# sourceMappingURL=PaymentReceivedBrandingTemplate.service.js.map