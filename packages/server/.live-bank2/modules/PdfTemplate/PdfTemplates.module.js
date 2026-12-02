"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PdfTemplatesModule = void 0;
const common_1 = require("@nestjs/common");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const TenancyDB_module_1 = require("../Tenancy/TenancyDB/TenancyDB.module");
const AssignPdfTemplateDefault_service_1 = require("./commands/AssignPdfTemplateDefault.service");
const CreatePdfTemplate_service_1 = require("./commands/CreatePdfTemplate.service");
const DeletePdfTemplate_service_1 = require("./commands/DeletePdfTemplate.service");
const EditPdfTemplate_service_1 = require("./commands/EditPdfTemplate.service");
const PdfTemplate_application_1 = require("./PdfTemplate.application");
const PdfTemplates_controller_1 = require("./PdfTemplates.controller");
const GetPdfTemplate_service_1 = require("./queries/GetPdfTemplate.service");
const BrandingTemplateDTOTransformer_1 = require("./BrandingTemplateDTOTransformer");
const GetOrganizationBrandingAttributes_service_1 = require("./queries/GetOrganizationBrandingAttributes.service");
const GetPdfTemplates_service_1 = require("./queries/GetPdfTemplates.service");
const GetPdfTemplateBrandingState_service_1 = require("./queries/GetPdfTemplateBrandingState.service");
const Attachment_module_1 = require("../Attachments/Attachment.module");
let PdfTemplatesModule = class PdfTemplatesModule {
};
exports.PdfTemplatesModule = PdfTemplatesModule;
exports.PdfTemplatesModule = PdfTemplatesModule = __decorate([
    (0, common_1.Module)({
        exports: [
            GetPdfTemplate_service_1.GetPdfTemplateService,
            BrandingTemplateDTOTransformer_1.BrandingTemplateDTOTransformer,
            GetOrganizationBrandingAttributes_service_1.GetOrganizationBrandingAttributesService,
        ],
        imports: [Tenancy_module_1.TenancyModule, TenancyDB_module_1.TenancyDatabaseModule, Attachment_module_1.AttachmentsModule],
        controllers: [PdfTemplates_controller_1.PdfTemplatesController],
        providers: [
            PdfTemplate_application_1.PdfTemplateApplication,
            CreatePdfTemplate_service_1.CreatePdfTemplateService,
            DeletePdfTemplate_service_1.DeletePdfTemplateService,
            GetPdfTemplate_service_1.GetPdfTemplateService,
            GetPdfTemplates_service_1.GetPdfTemplates,
            EditPdfTemplate_service_1.EditPdfTemplateService,
            AssignPdfTemplateDefault_service_1.AssignPdfTemplateDefaultService,
            BrandingTemplateDTOTransformer_1.BrandingTemplateDTOTransformer,
            GetOrganizationBrandingAttributes_service_1.GetOrganizationBrandingAttributesService,
            GetPdfTemplateBrandingState_service_1.GetPdfTemplateBrandingState,
        ],
    })
], PdfTemplatesModule);
//# sourceMappingURL=PdfTemplates.module.js.map