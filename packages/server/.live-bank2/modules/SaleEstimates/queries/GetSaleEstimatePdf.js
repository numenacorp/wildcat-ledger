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
exports.GetSaleEstimatePdf = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const GetSaleEstimate_service_1 = require("./GetSaleEstimate.service");
const utils_1 = require("../utils");
const SaleEstimatePdfTemplate_service_1 = require("../../SaleInvoices/queries/SaleEstimatePdfTemplate.service");
const ChromiumlyTenancy_service_1 = require("../../ChromiumlyTenancy/ChromiumlyTenancy.service");
const PdfTemplate_1 = require("../../PdfTemplate/models/PdfTemplate");
const events_1 = require("../../../common/events/events");
const SaleEstimate_1 = require("../models/SaleEstimate");
const pdf_templates_1 = require("@bigcapital/pdf-templates");
let GetSaleEstimatePdf = class GetSaleEstimatePdf {
    constructor(chromiumlyTenancy, getSaleEstimate, estimatePdfTemplate, eventPublisher, pdfTemplateModel, saleEstimateModel) {
        this.chromiumlyTenancy = chromiumlyTenancy;
        this.getSaleEstimate = getSaleEstimate;
        this.estimatePdfTemplate = estimatePdfTemplate;
        this.eventPublisher = eventPublisher;
        this.pdfTemplateModel = pdfTemplateModel;
        this.saleEstimateModel = saleEstimateModel;
    }
    async saleEstimateHtml(estimateId) {
        const brandingAttributes = await this.getEstimateBrandingAttributes(estimateId);
        return (0, pdf_templates_1.renderEstimatePaperTemplateHtml)({ ...brandingAttributes });
    }
    async getSaleEstimatePdf(saleEstimateId) {
        const filename = await this.getSaleEstimateFilename(saleEstimateId);
        const htmlContent = await this.saleEstimateHtml(saleEstimateId);
        const buffer = await this.chromiumlyTenancy.convertHtmlContent(htmlContent);
        const eventPayload = { saleEstimateId };
        await this.eventPublisher.emitAsync(events_1.events.saleEstimate.onPdfViewed, eventPayload);
        return [buffer, filename];
    }
    async getSaleEstimateFilename(estimateId) {
        const estimate = await this.saleEstimateModel()
            .query()
            .findById(estimateId);
        return `Estimate-${estimate.estimateNumber}`;
    }
    async getEstimateBrandingAttributes(estimateId) {
        const saleEstimate = await this.getSaleEstimate.getEstimate(estimateId);
        const templateId = saleEstimate.pdfTemplateId ??
            (await this.pdfTemplateModel().query().findOne({
                resource: 'SaleEstimate',
                default: true,
            }))?.id;
        const brandingTemplate = await this.estimatePdfTemplate.getEstimatePdfTemplate(templateId);
        return {
            ...brandingTemplate.attributes,
            ...(0, utils_1.transformEstimateToPdfTemplate)(saleEstimate),
        };
    }
};
exports.GetSaleEstimatePdf = GetSaleEstimatePdf;
exports.GetSaleEstimatePdf = GetSaleEstimatePdf = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(PdfTemplate_1.PdfTemplateModel.name)),
    __param(5, (0, common_1.Inject)(SaleEstimate_1.SaleEstimate.name)),
    __metadata("design:paramtypes", [ChromiumlyTenancy_service_1.ChromiumlyTenancy,
        GetSaleEstimate_service_1.GetSaleEstimate,
        SaleEstimatePdfTemplate_service_1.SaleEstimatePdfTemplate,
        event_emitter_1.EventEmitter2, Function, Function])
], GetSaleEstimatePdf);
//# sourceMappingURL=GetSaleEstimatePdf.js.map