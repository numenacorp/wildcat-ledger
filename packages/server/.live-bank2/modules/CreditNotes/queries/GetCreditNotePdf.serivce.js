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
exports.GetCreditNotePdf = void 0;
const common_1 = require("@nestjs/common");
const pdf_templates_1 = require("@bigcapital/pdf-templates");
const GetCreditNote_service_1 = require("./GetCreditNote.service");
const CreditNoteBrandingTemplate_service_1 = require("./CreditNoteBrandingTemplate.service");
const utils_1 = require("../utils");
const CreditNote_1 = require("../models/CreditNote");
const ChromiumlyTenancy_service_1 = require("../../ChromiumlyTenancy/ChromiumlyTenancy.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const PdfTemplate_1 = require("../../PdfTemplate/models/PdfTemplate");
const events_1 = require("../../../common/events/events");
let GetCreditNotePdf = class GetCreditNotePdf {
    constructor(chromiumlyTenancy, getCreditNoteService, creditNoteBrandingTemplate, eventPublisher, creditNoteModel, pdfTemplateModel) {
        this.chromiumlyTenancy = chromiumlyTenancy;
        this.getCreditNoteService = getCreditNoteService;
        this.creditNoteBrandingTemplate = creditNoteBrandingTemplate;
        this.eventPublisher = eventPublisher;
        this.creditNoteModel = creditNoteModel;
        this.pdfTemplateModel = pdfTemplateModel;
    }
    async getCreditNoteHtml(creditNoteId) {
        const brandingAttributes = await this.getCreditNoteBrandingAttributes(creditNoteId);
        const props = {
            ...brandingAttributes,
            companyLogoUri: brandingAttributes.companyLogoUri || '',
        };
        return (0, pdf_templates_1.renderCreditNotePaperTemplateHtml)(props);
    }
    async getCreditNotePdf(creditNoteId) {
        const filename = await this.getCreditNoteFilename(creditNoteId);
        const htmlContent = await this.getCreditNoteHtml(creditNoteId);
        const document = await this.chromiumlyTenancy.convertHtmlContent(htmlContent);
        const eventPayload = { creditNoteId };
        await this.eventPublisher.emitAsync(events_1.events.creditNote.onPdfViewed, eventPayload);
        return [document, filename];
    }
    async getCreditNoteFilename(creditNoteId) {
        const creditNote = await this.creditNoteModel()
            .query()
            .findById(creditNoteId);
        return `Credit-${creditNote.creditNoteNumber}`;
    }
    async getCreditNoteBrandingAttributes(creditNoteId) {
        const creditNote = await this.getCreditNoteService.getCreditNote(creditNoteId);
        const templateId = creditNote.pdfTemplateId ??
            (await this.pdfTemplateModel().query().findOne({
                resource: 'CreditNote',
                default: true,
            }))?.id;
        const brandingTemplate = await this.creditNoteBrandingTemplate.getCreditNoteBrandingTemplate(templateId);
        return {
            ...brandingTemplate.attributes,
            ...(0, utils_1.transformCreditNoteToPdfTemplate)(creditNote),
        };
    }
};
exports.GetCreditNotePdf = GetCreditNotePdf;
exports.GetCreditNotePdf = GetCreditNotePdf = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(CreditNote_1.CreditNote.name)),
    __param(5, (0, common_1.Inject)(PdfTemplate_1.PdfTemplateModel.name)),
    __metadata("design:paramtypes", [ChromiumlyTenancy_service_1.ChromiumlyTenancy,
        GetCreditNote_service_1.GetCreditNoteService,
        CreditNoteBrandingTemplate_service_1.CreditNoteBrandingTemplate,
        event_emitter_1.EventEmitter2, Function, Function])
], GetCreditNotePdf);
//# sourceMappingURL=GetCreditNotePdf.serivce.js.map