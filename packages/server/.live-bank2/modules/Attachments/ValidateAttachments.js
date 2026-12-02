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
exports.ValidateAttachments = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const Document_model_1 = require("./models/Document.model");
const ServiceError_1 = require("../Items/ServiceError");
let ValidateAttachments = class ValidateAttachments {
    constructor(documentModel) {
        this.documentModel = documentModel;
    }
    async validate(key) {
        const keys = (0, lodash_1.castArray)(key);
        const documents = await this.documentModel().query().whereIn('key', key);
        const documentKeys = documents.map((document) => document.key);
        const notFoundKeys = (0, lodash_1.difference)(keys, documentKeys);
        if (notFoundKeys.length > 0) {
            throw new ServiceError_1.ServiceError('DOCUMENT_KEYS_INVALID');
        }
    }
};
exports.ValidateAttachments = ValidateAttachments;
exports.ValidateAttachments = ValidateAttachments = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Document_model_1.DocumentModel.name)),
    __metadata("design:paramtypes", [Function])
], ValidateAttachments);
//# sourceMappingURL=ValidateAttachments.js.map