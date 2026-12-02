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
exports.AuthApiKeyAuthorizeService = void 0;
const common_1 = require("@nestjs/common");
const ApiKey_model_1 = require("../models/ApiKey.model");
const nestjs_cls_1 = require("nestjs-cls");
const TenantModel_1 = require("../../System/models/TenantModel");
const Auth_constants_1 = require("../Auth.constants");
const Auth_utils_1 = require("../Auth.utils");
let AuthApiKeyAuthorizeService = class AuthApiKeyAuthorizeService {
    constructor(clsService, apikeyModel, tenantModel) {
        this.clsService = clsService;
        this.apikeyModel = apikeyModel;
        this.tenantModel = tenantModel;
    }
    async authorize(apiKey) {
        if (!apiKey || !apiKey.startsWith(Auth_constants_1.AuthApiKeyPrefix)) {
            return false;
        }
        const apiKeyRecord = await this.apikeyModel
            .query()
            .findOne({ keyHash: (0, Auth_utils_1.hashApiKey)(apiKey) });
        if (!apiKeyRecord) {
            return false;
        }
        if (apiKeyRecord.revoked) {
            return false;
        }
        if (apiKeyRecord.expiresAt &&
            new Date(apiKeyRecord.expiresAt) < new Date()) {
            return false;
        }
        const tenant = await this.tenantModel
            .query()
            .findById(apiKeyRecord.tenantId);
        if (!tenant)
            return false;
        this.clsService.set('organizationId', tenant.organizationId);
        this.clsService.set('userId', apiKeyRecord.userId);
        return true;
    }
};
exports.AuthApiKeyAuthorizeService = AuthApiKeyAuthorizeService;
exports.AuthApiKeyAuthorizeService = AuthApiKeyAuthorizeService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(ApiKey_model_1.ApiKeyModel.name)),
    __param(2, (0, common_1.Inject)(TenantModel_1.TenantModel.name)),
    __metadata("design:paramtypes", [nestjs_cls_1.ClsService, Object, Object])
], AuthApiKeyAuthorizeService);
//# sourceMappingURL=AuthApiKeyAuthorization.service.js.map