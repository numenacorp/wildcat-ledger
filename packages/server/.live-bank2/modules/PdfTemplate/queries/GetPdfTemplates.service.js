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
exports.GetPdfTemplates = void 0;
const common_1 = require("@nestjs/common");
const GetPdfTemplates_transformer_1 = require("./GetPdfTemplates.transformer");
const PdfTemplate_1 = require("../models/PdfTemplate");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
let GetPdfTemplates = class GetPdfTemplates {
    constructor(transformInjectable, pdfTemplateModel) {
        this.transformInjectable = transformInjectable;
        this.pdfTemplateModel = pdfTemplateModel;
    }
    async getPdfTemplates(query) {
        const templates = await this.pdfTemplateModel()
            .query()
            .onBuild((q) => {
            if (query?.resource) {
                q.where('resource', query?.resource);
            }
            q.orderBy('createdAt', 'ASC');
        });
        return this.transformInjectable.transform(templates, new GetPdfTemplates_transformer_1.GetPdfTemplatesTransformer());
    }
};
exports.GetPdfTemplates = GetPdfTemplates;
exports.GetPdfTemplates = GetPdfTemplates = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(PdfTemplate_1.PdfTemplateModel.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetPdfTemplates);
//# sourceMappingURL=GetPdfTemplates.service.js.map