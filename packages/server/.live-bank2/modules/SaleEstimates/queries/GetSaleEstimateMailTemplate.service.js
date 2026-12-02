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
exports.GetSaleEstimateMailTemplateService = void 0;
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const email_components_1 = require("@bigcapital/email-components");
const common_1 = require("@nestjs/common");
const GetSaleEstimate_service_1 = require("./GetSaleEstimate.service");
const GetPdfTemplate_service_1 = require("../../PdfTemplate/queries/GetPdfTemplate.service");
const GetEstimateMailTemplateAttributes_transformer_1 = require("./GetEstimateMailTemplateAttributes.transformer");
let GetSaleEstimateMailTemplateService = class GetSaleEstimateMailTemplateService {
    constructor(getEstimateService, transformer, getBrandingTemplate) {
        this.getEstimateService = getEstimateService;
        this.transformer = transformer;
        this.getBrandingTemplate = getBrandingTemplate;
    }
    async getMailTemplateAttributes(estimateId) {
        const estimate = await this.getEstimateService.getEstimate(estimateId);
        const brandingTemplate = await this.getBrandingTemplate.getPdfTemplate(estimate.pdfTemplateId);
        const mailTemplateAttributes = await this.transformer.transform(estimate, new GetEstimateMailTemplateAttributes_transformer_1.GetEstimateMailTemplateAttributesTransformer(), {
            estimate,
            brandingTemplate,
        });
        return mailTemplateAttributes;
    }
    async getMailTemplate(estimateId, overrideAttributes) {
        const attributes = await this.getMailTemplateAttributes(estimateId);
        const mergedAttributes = {
            ...attributes,
            ...overrideAttributes,
        };
        return (0, email_components_1.renderEstimateEmailTemplate)(mergedAttributes);
    }
};
exports.GetSaleEstimateMailTemplateService = GetSaleEstimateMailTemplateService;
exports.GetSaleEstimateMailTemplateService = GetSaleEstimateMailTemplateService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GetSaleEstimate_service_1.GetSaleEstimate,
        TransformerInjectable_service_1.TransformerInjectable,
        GetPdfTemplate_service_1.GetPdfTemplateService])
], GetSaleEstimateMailTemplateService);
//# sourceMappingURL=GetSaleEstimateMailTemplate.service.js.map