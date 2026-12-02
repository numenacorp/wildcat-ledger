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
exports.SaleReceiptsPdfService = void 0;
const common_1 = require("@nestjs/common");
const GetSaleReceipt_service_1 = require("./GetSaleReceipt.service");
const SaleReceiptBrandingTemplate_service_1 = require("./SaleReceiptBrandingTemplate.service");
const utils_1 = require("../utils");
const SaleReceipt_1 = require("../models/SaleReceipt");
const ChromiumlyTenancy_service_1 = require("../../ChromiumlyTenancy/ChromiumlyTenancy.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const PdfTemplate_1 = require("../../PdfTemplate/models/PdfTemplate");
const events_1 = require("../../../common/events/events");
const pdf_templates_1 = require("@bigcapital/pdf-templates");
let SaleReceiptsPdfService = class SaleReceiptsPdfService {
    constructor(chromiumlyTenancy, getSaleReceiptService, saleReceiptBrandingTemplate, eventPublisher, saleReceiptModel, pdfTemplateModel) {
        this.chromiumlyTenancy = chromiumlyTenancy;
        this.getSaleReceiptService = getSaleReceiptService;
        this.saleReceiptBrandingTemplate = saleReceiptBrandingTemplate;
        this.eventPublisher = eventPublisher;
        this.saleReceiptModel = saleReceiptModel;
        this.pdfTemplateModel = pdfTemplateModel;
    }
    async saleReceiptHtml(saleReceiptId) {
        const brandingAttributes = await this.getReceiptBrandingAttributes(saleReceiptId);
        return (0, pdf_templates_1.renderReceiptPaperTemplateHtml)(brandingAttributes);
    }
    async saleReceiptPdf(saleReceiptId) {
        const filename = await this.getSaleReceiptFilename(saleReceiptId);
        const htmlContent = await this.saleReceiptHtml(saleReceiptId);
        const content = await this.chromiumlyTenancy.convertHtmlContent(htmlContent);
        const eventPayload = { saleReceiptId };
        await this.eventPublisher.emitAsync(events_1.events.saleReceipt.onPdfViewed, eventPayload);
        return [content, filename];
    }
    async getSaleReceiptFilename(receiptId) {
        const receipt = await this.saleReceiptModel().query().findById(receiptId);
        return `Receipt-${receipt.receiptNumber}`;
    }
    async getReceiptBrandingAttributes(receiptId) {
        const saleReceipt = await this.getSaleReceiptService.getSaleReceipt(receiptId);
        const templateId = saleReceipt.pdfTemplateId ??
            (await this.pdfTemplateModel().query().findOne({
                resource: 'SaleReceipt',
                default: true,
            }))?.id;
        const brandingTemplate = await this.saleReceiptBrandingTemplate.getSaleReceiptBrandingTemplate(templateId);
        return {
            ...brandingTemplate.attributes,
            ...(0, utils_1.transformReceiptToBrandingTemplateAttributes)(saleReceipt),
        };
    }
};
exports.SaleReceiptsPdfService = SaleReceiptsPdfService;
exports.SaleReceiptsPdfService = SaleReceiptsPdfService = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(SaleReceipt_1.SaleReceipt.name)),
    __param(5, (0, common_1.Inject)(PdfTemplate_1.PdfTemplateModel.name)),
    __metadata("design:paramtypes", [ChromiumlyTenancy_service_1.ChromiumlyTenancy,
        GetSaleReceipt_service_1.GetSaleReceipt,
        SaleReceiptBrandingTemplate_service_1.SaleReceiptBrandingTemplate,
        event_emitter_1.EventEmitter2, Function, Function])
], SaleReceiptsPdfService);
//# sourceMappingURL=SaleReceiptsPdf.service.js.map