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
exports.GetSaleReceiptMailTemplateService = void 0;
const email_components_1 = require("@bigcapital/email-components");
const common_1 = require("@nestjs/common");
const GetSaleReceipt_service_1 = require("./GetSaleReceipt.service");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const GetPdfTemplate_service_1 = require("../../PdfTemplate/queries/GetPdfTemplate.service");
const GetSaleReceiptMailTemplate_transformer_1 = require("./GetSaleReceiptMailTemplate.transformer");
let GetSaleReceiptMailTemplateService = class GetSaleReceiptMailTemplateService {
    constructor(getReceiptService, transformer, getBrandingTemplate) {
        this.getReceiptService = getReceiptService;
        this.transformer = transformer;
        this.getBrandingTemplate = getBrandingTemplate;
    }
    async getMailTemplateAttributes(receiptId) {
        const receipt = await this.getReceiptService.getSaleReceipt(receiptId);
        const brandingTemplate = await this.getBrandingTemplate.getPdfTemplate(receipt.pdfTemplateId);
        const mailTemplateAttributes = await this.transformer.transform(receipt, new GetSaleReceiptMailTemplate_transformer_1.GetSaleReceiptMailTemplateAttributesTransformer(), {
            receipt,
            brandingTemplate,
        });
        return mailTemplateAttributes;
    }
    async getMailTemplate(receiptId, overrideAttributes) {
        const attributes = await this.getMailTemplateAttributes(receiptId);
        const mergedAttributes = {
            ...attributes,
            ...overrideAttributes,
        };
        return (0, email_components_1.renderReceiptEmailTemplate)(mergedAttributes);
    }
};
exports.GetSaleReceiptMailTemplateService = GetSaleReceiptMailTemplateService;
exports.GetSaleReceiptMailTemplateService = GetSaleReceiptMailTemplateService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GetSaleReceipt_service_1.GetSaleReceipt,
        TransformerInjectable_service_1.TransformerInjectable,
        GetPdfTemplate_service_1.GetPdfTemplateService])
], GetSaleReceiptMailTemplateService);
//# sourceMappingURL=GetSaleReceiptMailTemplate.service.js.map