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
exports.GetPdfTemplateService = void 0;
const common_1 = require("@nestjs/common");
const GetPdfTemplate_transformer_1 = require("./GetPdfTemplate.transformer");
const PdfTemplate_1 = require("../models/PdfTemplate");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const GetAttachmentPresignedUrl_1 = require("../../Attachments/GetAttachmentPresignedUrl");
let GetPdfTemplateService = class GetPdfTemplateService {
    constructor(pdfTemplateModel, transformer, getPresignedUrlService) {
        this.pdfTemplateModel = pdfTemplateModel;
        this.transformer = transformer;
        this.getPresignedUrlService = getPresignedUrlService;
    }
    async getPdfTemplate(templateId, trx) {
        const template = await this.pdfTemplateModel()
            .query(trx)
            .findById(templateId)
            .throwIfNotFound();
        const companyLogoKey = template.attributes?.companyLogoKey;
        let companyLogoUri = null;
        if (companyLogoKey) {
            try {
                companyLogoUri =
                    await this.getPresignedUrlService.getPresignedUrl(companyLogoKey);
            }
            catch {
                companyLogoUri = null;
            }
        }
        return this.transformer.transform({ ...template, companyLogoUri }, new GetPdfTemplate_transformer_1.GetPdfTemplateTransformer());
    }
};
exports.GetPdfTemplateService = GetPdfTemplateService;
exports.GetPdfTemplateService = GetPdfTemplateService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(PdfTemplate_1.PdfTemplateModel.name)),
    __metadata("design:paramtypes", [Function, TransformerInjectable_service_1.TransformerInjectable,
        GetAttachmentPresignedUrl_1.GetAttachmentPresignedUrl])
], GetPdfTemplateService);
//# sourceMappingURL=GetPdfTemplate.service.js.map