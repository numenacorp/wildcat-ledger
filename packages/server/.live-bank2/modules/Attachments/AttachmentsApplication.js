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
exports.AttachmentsApplication = void 0;
const common_1 = require("@nestjs/common");
const UploadDocument_1 = require("./UploadDocument");
const DeleteAttachment_1 = require("./DeleteAttachment");
const GetAttachment_1 = require("./GetAttachment");
const LinkAttachment_1 = require("./LinkAttachment");
const UnlinkAttachment_1 = require("./UnlinkAttachment");
const GetAttachmentPresignedUrl_1 = require("./GetAttachmentPresignedUrl");
let AttachmentsApplication = class AttachmentsApplication {
    constructor(uploadDocumentService, deleteDocumentService, getDocumentService, linkDocumentService, unlinkDocumentService, getPresignedUrlService) {
        this.uploadDocumentService = uploadDocumentService;
        this.deleteDocumentService = deleteDocumentService;
        this.getDocumentService = getDocumentService;
        this.linkDocumentService = linkDocumentService;
        this.unlinkDocumentService = unlinkDocumentService;
        this.getPresignedUrlService = getPresignedUrlService;
    }
    upload(file) {
        return this.uploadDocumentService.upload(file);
    }
    delete(documentKey) {
        return this.deleteDocumentService.delete(documentKey);
    }
    get(documentKey) {
        return this.getDocumentService.getAttachment(documentKey);
    }
    link(filekey, modelRef, modelId) {
        return this.linkDocumentService.link(filekey, modelRef, modelId);
    }
    unlink(filekey, modelRef, modelId) {
        return this.unlinkDocumentService.unlink(filekey, modelRef, modelId);
    }
    getPresignedUrl(key) {
        return this.getPresignedUrlService.getPresignedUrl(key);
    }
};
exports.AttachmentsApplication = AttachmentsApplication;
exports.AttachmentsApplication = AttachmentsApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [UploadDocument_1.UploadDocument,
        DeleteAttachment_1.DeleteAttachment,
        GetAttachment_1.GetAttachment,
        LinkAttachment_1.LinkAttachment,
        UnlinkAttachment_1.UnlinkAttachment,
        GetAttachmentPresignedUrl_1.GetAttachmentPresignedUrl])
], AttachmentsApplication);
//# sourceMappingURL=AttachmentsApplication.js.map