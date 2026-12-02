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
exports.GetInvoicePaymentMail = void 0;
const email_components_1 = require("@bigcapital/email-components");
const GetSaleInvoice_service_1 = require("./GetSaleInvoice.service");
const GetPdfTemplate_service_1 = require("../../PdfTemplate/queries/GetPdfTemplate.service");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const GetInvoicePaymentMailAttributes_transformer_1 = require("./GetInvoicePaymentMailAttributes.transformer");
const common_1 = require("@nestjs/common");
let GetInvoicePaymentMail = class GetInvoicePaymentMail {
    constructor(getSaleInvoiceService, getBrandingTemplate, transformer) {
        this.getSaleInvoiceService = getSaleInvoiceService;
        this.getBrandingTemplate = getBrandingTemplate;
        this.transformer = transformer;
    }
    async getMailTemplateAttributes(invoiceId) {
        const invoice = await this.getSaleInvoiceService.getSaleInvoice(invoiceId);
        const brandingTemplate = await this.getBrandingTemplate.getPdfTemplate(invoice.pdfTemplateId);
        const mailTemplateAttributes = await this.transformer.transform(invoice, new GetInvoicePaymentMailAttributes_transformer_1.GetInvoicePaymentMailAttributesTransformer(), {
            invoice,
            brandingTemplate,
        });
        return mailTemplateAttributes;
    }
    async getMailTemplate(invoiceId, overrideAttributes) {
        const attributes = await this.getMailTemplateAttributes(invoiceId);
        const mergedAttributes = { ...attributes, ...overrideAttributes };
        return (0, email_components_1.renderInvoicePaymentEmail)(mergedAttributes);
    }
};
exports.GetInvoicePaymentMail = GetInvoicePaymentMail;
exports.GetInvoicePaymentMail = GetInvoicePaymentMail = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GetSaleInvoice_service_1.GetSaleInvoice,
        GetPdfTemplate_service_1.GetPdfTemplateService,
        TransformerInjectable_service_1.TransformerInjectable])
], GetInvoicePaymentMail);
//# sourceMappingURL=GetInvoicePaymentMail.service.js.map