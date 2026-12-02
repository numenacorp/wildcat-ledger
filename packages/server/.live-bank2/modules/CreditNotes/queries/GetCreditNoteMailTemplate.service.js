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
exports.GetCreditNoteMailTemplateService = void 0;
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const email_components_1 = require("@bigcapital/email-components");
const common_1 = require("@nestjs/common");
const GetCreditNote_service_1 = require("./GetCreditNote.service");
const CreditNoteBrandingTemplate_service_1 = require("./CreditNoteBrandingTemplate.service");
const GetCreditNoteMailTemplateAttributes_transformer_1 = require("./GetCreditNoteMailTemplateAttributes.transformer");
const PdfTemplate_1 = require("../../PdfTemplate/models/PdfTemplate");
let GetCreditNoteMailTemplateService = class GetCreditNoteMailTemplateService {
    constructor(getCreditNoteService, transformer, creditNoteBrandingTemplate, pdfTemplateModel) {
        this.getCreditNoteService = getCreditNoteService;
        this.transformer = transformer;
        this.creditNoteBrandingTemplate = creditNoteBrandingTemplate;
        this.pdfTemplateModel = pdfTemplateModel;
    }
    async getMailTemplateAttributes(creditNoteId) {
        const creditNote = await this.getCreditNoteService.getCreditNote(creditNoteId);
        const templateId = creditNote.pdfTemplateId ??
            (await this.pdfTemplateModel().query().findOne({
                resource: 'CreditNote',
                default: true,
            }))?.id;
        const brandingTemplate = await this.creditNoteBrandingTemplate.getCreditNoteBrandingTemplate(templateId);
        const mailTemplateAttributes = await this.transformer.transform(creditNote, new GetCreditNoteMailTemplateAttributes_transformer_1.GetCreditNoteMailTemplateAttributesTransformer(), {
            creditNote,
            brandingTemplate,
        });
        return mailTemplateAttributes;
    }
    async getMailTemplate(creditNoteId, overrideAttributes) {
        const attributes = await this.getMailTemplateAttributes(creditNoteId);
        const mergedAttributes = {
            ...attributes,
            ...overrideAttributes,
        };
        return (0, email_components_1.renderCreditNoteEmailTemplate)(mergedAttributes);
    }
};
exports.GetCreditNoteMailTemplateService = GetCreditNoteMailTemplateService;
exports.GetCreditNoteMailTemplateService = GetCreditNoteMailTemplateService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(PdfTemplate_1.PdfTemplateModel.name)),
    __metadata("design:paramtypes", [GetCreditNote_service_1.GetCreditNoteService,
        TransformerInjectable_service_1.TransformerInjectable,
        CreditNoteBrandingTemplate_service_1.CreditNoteBrandingTemplate, Function])
], GetCreditNoteMailTemplateService);
//# sourceMappingURL=GetCreditNoteMailTemplate.service.js.map