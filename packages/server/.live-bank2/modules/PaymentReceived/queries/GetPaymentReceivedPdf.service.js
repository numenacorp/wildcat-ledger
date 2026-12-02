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
exports.GetPaymentReceivedPdfService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const pdf_templates_1 = require("@bigcapital/pdf-templates");
const GetPaymentReceived_service_1 = require("./GetPaymentReceived.service");
const PaymentReceivedBrandingTemplate_service_1 = require("./PaymentReceivedBrandingTemplate.service");
const utils_1 = require("../utils");
const PaymentReceived_1 = require("../models/PaymentReceived");
const PdfTemplate_1 = require("../../PdfTemplate/models/PdfTemplate");
const ChromiumlyTenancy_service_1 = require("../../ChromiumlyTenancy/ChromiumlyTenancy.service");
const events_1 = require("../../../common/events/events");
let GetPaymentReceivedPdfService = class GetPaymentReceivedPdfService {
    constructor(chromiumlyTenancy, getPaymentService, paymentBrandingTemplateService, eventPublisher, paymentReceiveModel, pdfTemplateModel) {
        this.chromiumlyTenancy = chromiumlyTenancy;
        this.getPaymentService = getPaymentService;
        this.paymentBrandingTemplateService = paymentBrandingTemplateService;
        this.eventPublisher = eventPublisher;
        this.paymentReceiveModel = paymentReceiveModel;
        this.pdfTemplateModel = pdfTemplateModel;
    }
    async getPaymentReceivedHtml(paymentReceivedId) {
        const brandingAttributes = await this.getPaymentBrandingAttributes(paymentReceivedId);
        return (0, pdf_templates_1.renderPaymentReceivedPaperTemplateHtml)(brandingAttributes);
    }
    async getPaymentReceivePdf(paymentReceivedId) {
        const htmlContent = await this.getPaymentReceivedHtml(paymentReceivedId);
        const filename = await this.getPaymentReceivedFilename(paymentReceivedId);
        const content = await this.chromiumlyTenancy.convertHtmlContent(htmlContent);
        const eventPayload = { paymentReceivedId };
        await this.eventPublisher.emitAsync(events_1.events.paymentReceive.onPdfViewed, eventPayload);
        return [content, filename];
    }
    async getPaymentReceivedFilename(paymentReceivedId) {
        const payment = await this.paymentReceiveModel()
            .query()
            .findById(paymentReceivedId);
        return `Payment-${payment.paymentReceiveNo}`;
    }
    async getPaymentBrandingAttributes(paymentReceivedId) {
        const paymentReceived = await this.getPaymentService.getPaymentReceive(paymentReceivedId);
        const templateId = paymentReceived?.pdfTemplateId ??
            (await this.pdfTemplateModel().query().findOne({
                resource: 'PaymentReceive',
                default: true,
            }))?.id;
        const brandingTemplate = await this.paymentBrandingTemplateService.getPaymentReceivedPdfTemplate(templateId);
        return {
            ...brandingTemplate.attributes,
            ...(0, utils_1.transformPaymentReceivedToPdfTemplate)(paymentReceived),
        };
    }
};
exports.GetPaymentReceivedPdfService = GetPaymentReceivedPdfService;
exports.GetPaymentReceivedPdfService = GetPaymentReceivedPdfService = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(PaymentReceived_1.PaymentReceived.name)),
    __param(5, (0, common_1.Inject)(PdfTemplate_1.PdfTemplateModel.name)),
    __metadata("design:paramtypes", [ChromiumlyTenancy_service_1.ChromiumlyTenancy,
        GetPaymentReceived_service_1.GetPaymentReceivedService,
        PaymentReceivedBrandingTemplate_service_1.PaymentReceivedBrandingTemplate,
        event_emitter_1.EventEmitter2, Function, Function])
], GetPaymentReceivedPdfService);
//# sourceMappingURL=GetPaymentReceivedPdf.service.js.map