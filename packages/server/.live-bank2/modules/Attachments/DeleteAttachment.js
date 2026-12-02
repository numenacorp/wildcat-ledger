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
exports.DeleteAttachment = void 0;
const common_1 = require("@nestjs/common");
const client_s3_1 = require("@aws-sdk/client-s3");
const config_1 = require("@nestjs/config");
const UnitOfWork_service_1 = require("../Tenancy/TenancyDB/UnitOfWork.service");
const S3_module_1 = require("../S3/S3.module");
const Document_model_1 = require("./models/Document.model");
const DocumentLink_model_1 = require("./models/DocumentLink.model");
let DeleteAttachment = class DeleteAttachment {
    constructor(uow, configService, s3Client, documentModel, documentLinkModel) {
        this.uow = uow;
        this.configService = configService;
        this.s3Client = s3Client;
        this.documentModel = documentModel;
        this.documentLinkModel = documentLinkModel;
    }
    async delete(filekey) {
        const foundDocument = await this.documentModel()
            .query()
            .findOne('key', filekey)
            .throwIfNotFound();
        const params = {
            Bucket: this.configService.get('s3.bucket'),
            Key: filekey,
        };
        await this.s3Client.send(new client_s3_1.DeleteObjectCommand(params));
        await this.uow.withTransaction(async (trx) => {
            await this.documentLinkModel()
                .query(trx)
                .where('documentId', foundDocument.id)
                .delete();
            await this.documentModel().query(trx).findById(foundDocument.id).delete();
        });
    }
};
exports.DeleteAttachment = DeleteAttachment;
exports.DeleteAttachment = DeleteAttachment = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(S3_module_1.S3_CLIENT)),
    __param(3, (0, common_1.Inject)(Document_model_1.DocumentModel.name)),
    __param(4, (0, common_1.Inject)(DocumentLink_model_1.DocumentLinkModel.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        config_1.ConfigService,
        client_s3_1.S3Client, Function, Function])
], DeleteAttachment);
//# sourceMappingURL=DeleteAttachment.js.map