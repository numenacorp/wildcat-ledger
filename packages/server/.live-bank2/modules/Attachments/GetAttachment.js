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
exports.GetAttachment = void 0;
const client_s3_1 = require("@aws-sdk/client-s3");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const S3_module_1 = require("../S3/S3.module");
const Document_model_1 = require("./models/Document.model");
let GetAttachment = class GetAttachment {
    constructor(configService, s3, documentModel) {
        this.configService = configService;
        this.s3 = s3;
        this.documentModel = documentModel;
    }
    async getAttachment(filekey) {
        await this.documentModel()
            .query()
            .findOne('key', filekey)
            .throwIfNotFound();
        const params = {
            Bucket: this.configService.get('s3.bucket'),
            Key: filekey,
        };
        const data = await this.s3.send(new client_s3_1.GetObjectCommand(params));
        return data;
    }
};
exports.GetAttachment = GetAttachment;
exports.GetAttachment = GetAttachment = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(S3_module_1.S3_CLIENT)),
    __param(2, (0, common_1.Inject)(Document_model_1.DocumentModel.name)),
    __metadata("design:paramtypes", [config_1.ConfigService,
        client_s3_1.S3Client, Function])
], GetAttachment);
//# sourceMappingURL=GetAttachment.js.map