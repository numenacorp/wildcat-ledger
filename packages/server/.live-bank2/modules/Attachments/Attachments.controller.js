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
exports.AttachmentsController = void 0;
const mime_types_1 = require("mime-types");
const swagger_1 = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const Attachment_dto_1 = require("./dtos/Attachment.dto");
const AttachmentsApplication_1 = require("./AttachmentsApplication");
const S3UploadPipeline_1 = require("./S3UploadPipeline");
const file_interceptor_1 = require("../../common/interceptors/file.interceptor");
const config_1 = require("@nestjs/config");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const Attachments_types_1 = require("./Attachments.types");
let AttachmentsController = class AttachmentsController {
    constructor(attachmentsApplication, uploadPipelineService, configService) {
        this.attachmentsApplication = attachmentsApplication;
        this.uploadPipelineService = uploadPipelineService;
        this.configService = configService;
    }
    async uploadAttachment(file) {
        if (!file) {
            throw new common_1.BadRequestException({
                errorType: 'FILE_UPLOAD_FAILED',
                message: 'No file uploaded.',
            });
        }
        const data = await this.attachmentsApplication.upload(file);
        return {
            status: 200,
            message: 'The document has uploaded successfully.',
            data,
        };
    }
    async getAttachment(res, documentId) {
        const data = await this.attachmentsApplication.get(documentId);
        const byte = await data.Body.transformToByteArray();
        const contentType = data.ContentType || 'application/octet-stream';
        const extension = mime_types_1.default.extension(contentType) || 'bin';
        const buffer = Buffer.from(byte);
        res.set('Content-Disposition', `filename="${documentId}.${extension}"`);
        res.set('Content-Type', contentType);
        res.send(buffer);
    }
    async deleteAttachment(documentId) {
        await this.attachmentsApplication.delete(documentId);
        return {
            status: 200,
            message: 'The document has been delete successfully.',
        };
    }
    async linkDocument(linkDocumentDto, documentId) {
        await this.attachmentsApplication.link(documentId, linkDocumentDto.modelRef, linkDocumentDto.modelId);
        return {
            status: 200,
            message: 'The document has been linked successfully.',
        };
    }
    async unlinkDocument(unlinkDto, documentId) {
        await this.attachmentsApplication.link(documentId, unlinkDto.modelRef, unlinkDto.modelId);
        return {
            status: 200,
            message: 'The document has been linked successfully.',
        };
    }
    async getAttachmentPresignedUrl(documentKey) {
        const presignedUrl = await this.attachmentsApplication.getPresignedUrl(documentKey);
        return { presignedUrl };
    }
};
exports.AttachmentsController = AttachmentsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(200),
    (0, common_1.UseInterceptors)((0, file_interceptor_1.FileInterceptor)('file')),
    (0, swagger_1.ApiConsumes)('multipart/form-data'),
    (0, RequirePermission_decorator_1.RequirePermission)(Attachments_types_1.AttachmentAction.Create, Roles_types_1.AbilitySubject.Attachment),
    (0, swagger_1.ApiOperation)({ summary: 'Upload attachment to S3' }),
    (0, swagger_1.ApiBody)({ description: 'Upload attachment', type: Attachment_dto_1.UploadAttachmentDto }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The document has been uploaded successfully',
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Bad request - no file was provided in the upload',
    }),
    __param(0, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AttachmentsController.prototype, "uploadAttachment", null);
__decorate([
    (0, common_1.Get)('/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get attachment by ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Attachment ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Returns the attachment file' }),
    (0, RequirePermission_decorator_1.RequirePermission)(Attachments_types_1.AttachmentAction.View, Roles_types_1.AbilitySubject.Attachment),
    __param(0, (0, common_1.Res)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], AttachmentsController.prototype, "getAttachment", null);
__decorate([
    (0, common_1.Delete)('/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Delete attachment by ID' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Attachment ID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The document has been deleted successfully',
    }),
    (0, RequirePermission_decorator_1.RequirePermission)(Attachments_types_1.AttachmentAction.Delete, Roles_types_1.AbilitySubject.Attachment),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AttachmentsController.prototype, "deleteAttachment", null);
__decorate([
    (0, common_1.Post)('/:id/link'),
    (0, swagger_1.ApiOperation)({ summary: 'Link attachment to a model' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Attachment ID' }),
    (0, swagger_1.ApiBody)({ type: Attachment_dto_1.LinkAttachmentDto }),
    (0, RequirePermission_decorator_1.RequirePermission)(Attachments_types_1.AttachmentAction.Create, Roles_types_1.AbilitySubject.Attachment),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The document has been linked successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Attachment_dto_1.LinkAttachmentDto, String]),
    __metadata("design:returntype", Promise)
], AttachmentsController.prototype, "linkDocument", null);
__decorate([
    (0, common_1.Post)('/:id/unlink'),
    (0, swagger_1.ApiOperation)({ summary: 'Unlink attachment from a model' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Attachment ID' }),
    (0, swagger_1.ApiBody)({ type: Attachment_dto_1.UnlinkAttachmentDto }),
    (0, RequirePermission_decorator_1.RequirePermission)(Attachments_types_1.AttachmentAction.Delete, Roles_types_1.AbilitySubject.Attachment),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The document has been unlinked successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Attachment_dto_1.UnlinkAttachmentDto, String]),
    __metadata("design:returntype", Promise)
], AttachmentsController.prototype, "unlinkDocument", null);
__decorate([
    (0, common_1.Get)('/:id/presigned-url'),
    (0, swagger_1.ApiOperation)({ summary: 'Get presigned URL for attachment' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Attachment ID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Returns the presigned URL for the attachment',
    }),
    (0, RequirePermission_decorator_1.RequirePermission)(Attachments_types_1.AttachmentAction.View, Roles_types_1.AbilitySubject.Attachment),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AttachmentsController.prototype, "getAttachmentPresignedUrl", null);
exports.AttachmentsController = AttachmentsController = __decorate([
    (0, swagger_1.ApiTags)('Attachments'),
    (0, common_1.Controller)('/attachments'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [AttachmentsApplication_1.AttachmentsApplication,
        S3UploadPipeline_1.AttachmentUploadPipeline,
        config_1.ConfigService])
], AttachmentsController);
//# sourceMappingURL=Attachments.controller.js.map