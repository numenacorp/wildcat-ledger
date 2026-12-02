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
exports.GetAttachmentPresignedUrl = void 0;
const common_1 = require("@nestjs/common");
const client_s3_1 = require("@aws-sdk/client-s3");
const s3_request_presigner_1 = require("@aws-sdk/s3-request-presigner");
const config_1 = require("@nestjs/config");
const Document_model_1 = require("./models/Document.model");
const S3_module_1 = require("../S3/S3.module");
let GetAttachmentPresignedUrl = class GetAttachmentPresignedUrl {
    constructor(configService, documentModel, s3Client) {
        this.configService = configService;
        this.documentModel = documentModel;
        this.s3Client = s3Client;
    }
    async getPresignedUrl(key) {
        const foundDocument = await this.documentModel()
            .query()
            .findOne({ key })
            .throwIfNotFound();
        const config = this.configService.get('s3');
        let ResponseContentDisposition = 'attachment';
        if (foundDocument && foundDocument.originName) {
            ResponseContentDisposition += `; filename="${foundDocument.originName}"`;
        }
        const command = new client_s3_1.GetObjectCommand({
            Bucket: config.bucket,
            Key: key,
            ResponseContentDisposition,
        });
        const signedUrl = await (0, s3_request_presigner_1.getSignedUrl)(this.s3Client, command, {
            expiresIn: 300,
        });
        return signedUrl;
    }
};
exports.GetAttachmentPresignedUrl = GetAttachmentPresignedUrl;
exports.GetAttachmentPresignedUrl = GetAttachmentPresignedUrl = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(Document_model_1.DocumentModel.name)),
    __param(2, (0, common_1.Inject)(S3_module_1.S3_CLIENT)),
    __metadata("design:paramtypes", [config_1.ConfigService, Function, client_s3_1.S3Client])
], GetAttachmentPresignedUrl);
//# sourceMappingURL=GetAttachmentPresignedUrl.js.map