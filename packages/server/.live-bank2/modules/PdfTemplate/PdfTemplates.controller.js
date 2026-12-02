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
exports.PdfTemplatesController = void 0;
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const PdfTemplate_application_1 = require("./PdfTemplate.application");
const PdfTemplate_dto_1 = require("./dtos/PdfTemplate.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Permission_guard_1 = require("../Roles/Permission.guard");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Roles_types_1 = require("../Roles/Roles.types");
const Settings_types_1 = require("../Settings/Settings.types");
let PdfTemplatesController = class PdfTemplatesController {
    constructor(pdfTemplateApplication) {
        this.pdfTemplateApplication = pdfTemplateApplication;
    }
    async createPdfTemplate(createDTO) {
        return this.pdfTemplateApplication.createPdfTemplate(createDTO);
    }
    async deletePdfTemplate(templateId) {
        return this.pdfTemplateApplication.deletePdfTemplate(templateId);
    }
    async getPdfTemplateBrandingState() {
        return this.pdfTemplateApplication.getPdfTemplateBrandingState();
    }
    async getPdfTemplate(templateId) {
        return this.pdfTemplateApplication.getPdfTemplate(templateId);
    }
    async getPdfTemplates(resource) {
        return this.pdfTemplateApplication.getPdfTemplates({ resource });
    }
    async editPdfTemplate(templateId, editDTO) {
        return this.pdfTemplateApplication.editPdfTemplate(templateId, editDTO);
    }
    async assignPdfTemplateAsDefault(templateId) {
        return this.pdfTemplateApplication.assignPdfTemplateAsDefault(templateId);
    }
};
exports.PdfTemplatesController = PdfTemplatesController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new PDF template.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The PDF template has been successfully created.',
    }),
    (0, RequirePermission_decorator_1.RequirePermission)(Settings_types_1.PreferencesAction.Mutate, Roles_types_1.AbilitySubject.Preferences),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [PdfTemplate_dto_1.CreatePdfTemplateDto]),
    __metadata("design:returntype", Promise)
], PdfTemplatesController.prototype, "createPdfTemplate", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given PDF template.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The PDF template has been successfully deleted.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The PDF template not found.' }),
    (0, RequirePermission_decorator_1.RequirePermission)(Settings_types_1.PreferencesAction.Mutate, Roles_types_1.AbilitySubject.Preferences),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PdfTemplatesController.prototype, "deletePdfTemplate", null);
__decorate([
    (0, common_1.Get)('/state'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the PDF template branding state.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The PDF template branding state has been successfully retrieved.',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PdfTemplatesController.prototype, "getPdfTemplateBrandingState", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the PDF template details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The PDF template details have been successfully retrieved.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The PDF template not found.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PdfTemplatesController.prototype, "getPdfTemplate", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Retrieves the PDF templates.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The PDF templates have been successfully retrieved.',
    }),
    __param(0, (0, common_1.Query)('resource')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PdfTemplatesController.prototype, "getPdfTemplates", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given PDF template.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The PDF template has been successfully edited.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The PDF template not found.' }),
    (0, RequirePermission_decorator_1.RequirePermission)(Settings_types_1.PreferencesAction.Mutate, Roles_types_1.AbilitySubject.Preferences),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, PdfTemplate_dto_1.EditPdfTemplateDto]),
    __metadata("design:returntype", Promise)
], PdfTemplatesController.prototype, "editPdfTemplate", null);
__decorate([
    (0, common_1.Put)(':id/assign-default'),
    (0, swagger_1.ApiOperation)({ summary: 'Assign the given PDF template as default.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The PDF template has been successfully assigned as default.',
    }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'The PDF template not found.' }),
    (0, RequirePermission_decorator_1.RequirePermission)(Settings_types_1.PreferencesAction.Mutate, Roles_types_1.AbilitySubject.Preferences),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PdfTemplatesController.prototype, "assignPdfTemplateAsDefault", null);
exports.PdfTemplatesController = PdfTemplatesController = __decorate([
    (0, common_1.Controller)('pdf-templates'),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    (0, swagger_1.ApiTags)('Pdf Templates'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    __metadata("design:paramtypes", [PdfTemplate_application_1.PdfTemplateApplication])
], PdfTemplatesController);
//# sourceMappingURL=PdfTemplates.controller.js.map