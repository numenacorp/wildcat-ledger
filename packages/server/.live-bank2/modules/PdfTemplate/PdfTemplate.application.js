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
exports.PdfTemplateApplication = void 0;
const common_1 = require("@nestjs/common");
const CreatePdfTemplate_service_1 = require("./commands/CreatePdfTemplate.service");
const DeletePdfTemplate_service_1 = require("./commands/DeletePdfTemplate.service");
const GetPdfTemplate_service_1 = require("./queries/GetPdfTemplate.service");
const EditPdfTemplate_service_1 = require("./commands/EditPdfTemplate.service");
const AssignPdfTemplateDefault_service_1 = require("./commands/AssignPdfTemplateDefault.service");
const GetOrganizationBrandingAttributes_service_1 = require("./queries/GetOrganizationBrandingAttributes.service");
const GetPdfTemplates_service_1 = require("./queries/GetPdfTemplates.service");
const GetPdfTemplateBrandingState_service_1 = require("./queries/GetPdfTemplateBrandingState.service");
let PdfTemplateApplication = class PdfTemplateApplication {
    constructor(createPdfTemplateService, getPdfTemplateService, deletePdfTemplateService, getPdfTemplatesService, editPdfTemplateService, assignPdfTemplateDefaultService, getPdfTemplateBrandingStateService, getOrganizationBrandingAttributesService) {
        this.createPdfTemplateService = createPdfTemplateService;
        this.getPdfTemplateService = getPdfTemplateService;
        this.deletePdfTemplateService = deletePdfTemplateService;
        this.getPdfTemplatesService = getPdfTemplatesService;
        this.editPdfTemplateService = editPdfTemplateService;
        this.assignPdfTemplateDefaultService = assignPdfTemplateDefaultService;
        this.getPdfTemplateBrandingStateService = getPdfTemplateBrandingStateService;
        this.getOrganizationBrandingAttributesService = getOrganizationBrandingAttributesService;
    }
    createPdfTemplate(createDTO) {
        return this.createPdfTemplateService.createPdfTemplate(createDTO);
    }
    deletePdfTemplate(templateId) {
        return this.deletePdfTemplateService.deletePdfTemplate(templateId);
    }
    getPdfTemplate(templateId) {
        return this.getPdfTemplateService.getPdfTemplate(templateId);
    }
    getPdfTemplates(query) {
        return this.getPdfTemplatesService.getPdfTemplates(query);
    }
    editPdfTemplate(templateId, editDTO) {
        return this.editPdfTemplateService.editPdfTemplate(templateId, editDTO);
    }
    getPdfTemplateBrandingState() {
        return this.getPdfTemplateBrandingStateService.execute();
    }
    assignPdfTemplateAsDefault(templateId) {
        return this.assignPdfTemplateDefaultService.assignDefaultTemplate(templateId);
    }
    getOrganizationBrandingAttributes() {
        return this.getOrganizationBrandingAttributesService.execute();
    }
};
exports.PdfTemplateApplication = PdfTemplateApplication;
exports.PdfTemplateApplication = PdfTemplateApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreatePdfTemplate_service_1.CreatePdfTemplateService,
        GetPdfTemplate_service_1.GetPdfTemplateService,
        DeletePdfTemplate_service_1.DeletePdfTemplateService,
        GetPdfTemplates_service_1.GetPdfTemplates,
        EditPdfTemplate_service_1.EditPdfTemplateService,
        AssignPdfTemplateDefault_service_1.AssignPdfTemplateDefaultService,
        GetPdfTemplateBrandingState_service_1.GetPdfTemplateBrandingState,
        GetOrganizationBrandingAttributes_service_1.GetOrganizationBrandingAttributesService])
], PdfTemplateApplication);
//# sourceMappingURL=PdfTemplate.application.js.map