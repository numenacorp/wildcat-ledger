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
exports.SaleInvoicePdf = void 0;
const common_1 = require("@nestjs/common");
const pdf_templates_1 = require("@bigcapital/pdf-templates");
const event_emitter_1 = require("@nestjs/event-emitter");
const GetSaleInvoice_service_1 = require("./GetSaleInvoice.service");
const utils_1 = require("../utils");
const SaleInvoicePdfTemplate_service_1 = require("./SaleInvoicePdfTemplate.service");
const ChromiumlyTenancy_service_1 = require("../../ChromiumlyTenancy/ChromiumlyTenancy.service");
const SaleInvoice_1 = require("../models/SaleInvoice");
const PdfTemplate_1 = require("../../PdfTemplate/models/PdfTemplate");
const events_1 = require("../../../common/events/events");
let SaleInvoicePdf = class SaleInvoicePdf {
    constructor(chromiumlyTenancy, getInvoiceService, invoiceBrandingTemplateService, eventPublisher, saleInvoiceModel, pdfTemplateModel) {
        this.chromiumlyTenancy = chromiumlyTenancy;
        this.getInvoiceService = getInvoiceService;
        this.invoiceBrandingTemplateService = invoiceBrandingTemplateService;
        this.eventPublisher = eventPublisher;
        this.saleInvoiceModel = saleInvoiceModel;
        this.pdfTemplateModel = pdfTemplateModel;
    }
    async getSaleInvoiceHtml(invoiceId) {
        const brandingAttributes = await this.getInvoiceBrandingAttributes(invoiceId);
        return (0, pdf_templates_1.renderInvoicePaperTemplateHtml)({
            ...brandingAttributes,
        });
    }
    async getSaleInvoicePdf(invoiceId) {
        const filename = await this.getInvoicePdfFilename(invoiceId);
        const htmlContent = await this.getSaleInvoiceHtml(invoiceId);
        const buffer = await this.chromiumlyTenancy.convertHtmlContent(htmlContent);
        const eventPayload = { saleInvoiceId: invoiceId };
        await this.eventPublisher.emitAsync(events_1.events.saleInvoice.onPdfViewed, eventPayload);
        return [buffer, filename];
    }
    async getInvoicePdfFilename(invoiceId) {
        const invoice = await this.saleInvoiceModel().query().findById(invoiceId);
        return `Invoice-${invoice.invoiceNo}`;
    }
    async getInvoiceBrandingAttributes(invoiceId) {
        const invoice = await this.getInvoiceService.getSaleInvoice(invoiceId);
        const templateId = invoice.pdfTemplateId ??
            (await this.pdfTemplateModel().query().findOne({
                resource: 'SaleInvoice',
                default: true,
            }))?.id;
        const brandingTemplate = await this.invoiceBrandingTemplateService.getInvoicePdfTemplate(templateId);
        return {
            ...brandingTemplate.attributes,
            ...(0, utils_1.transformInvoiceToPdfTemplate)(invoice),
        };
    }
};
exports.SaleInvoicePdf = SaleInvoicePdf;
exports.SaleInvoicePdf = SaleInvoicePdf = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __param(5, (0, common_1.Inject)(PdfTemplate_1.PdfTemplateModel.name)),
    __metadata("design:paramtypes", [ChromiumlyTenancy_service_1.ChromiumlyTenancy,
        GetSaleInvoice_service_1.GetSaleInvoice,
        SaleInvoicePdfTemplate_service_1.SaleInvoicePdfTemplate,
        event_emitter_1.EventEmitter2, Function, Function])
], SaleInvoicePdf);
//# sourceMappingURL=SaleInvoicePdf.service.js.map