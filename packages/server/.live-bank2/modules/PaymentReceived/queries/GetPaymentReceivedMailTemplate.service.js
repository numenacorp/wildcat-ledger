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
exports.GetPaymentReceivedMailTemplate = void 0;
const email_components_1 = require("@bigcapital/email-components");
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const GetPdfTemplate_service_1 = require("../../PdfTemplate/queries/GetPdfTemplate.service");
const GetPaymentReceived_service_1 = require("./GetPaymentReceived.service");
const GetPaymentReceivedMailTemplateAttrs_transformer_1 = require("./GetPaymentReceivedMailTemplateAttrs.transformer");
let GetPaymentReceivedMailTemplate = class GetPaymentReceivedMailTemplate {
    constructor(getPaymentReceivedService, getBrandingTemplate, transformer) {
        this.getPaymentReceivedService = getPaymentReceivedService;
        this.getBrandingTemplate = getBrandingTemplate;
        this.transformer = transformer;
    }
    async getMailTemplateAttributes(paymentReceivedId) {
        const paymentReceived = await this.getPaymentReceivedService.getPaymentReceive(paymentReceivedId);
        const brandingTemplate = await this.getBrandingTemplate.getPdfTemplate(paymentReceived.pdfTemplateId);
        const mailTemplateAttributes = await this.transformer.transform(paymentReceived, new GetPaymentReceivedMailTemplateAttrs_transformer_1.GetPaymentReceivedMailTemplateAttrsTransformer(), {
            paymentReceived,
            brandingTemplate,
        });
        return mailTemplateAttributes;
    }
    async getMailTemplate(paymentReceivedId, overrideAttributes) {
        const mailTemplateAttributes = await this.getMailTemplateAttributes(paymentReceivedId);
        const mergedAttributes = {
            ...mailTemplateAttributes,
            ...overrideAttributes,
        };
        return (0, email_components_1.renderPaymentReceivedEmailTemplate)(mergedAttributes);
    }
};
exports.GetPaymentReceivedMailTemplate = GetPaymentReceivedMailTemplate;
exports.GetPaymentReceivedMailTemplate = GetPaymentReceivedMailTemplate = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GetPaymentReceived_service_1.GetPaymentReceivedService,
        GetPdfTemplate_service_1.GetPdfTemplateService,
        TransformerInjectable_service_1.TransformerInjectable])
], GetPaymentReceivedMailTemplate);
//# sourceMappingURL=GetPaymentReceivedMailTemplate.service.js.map