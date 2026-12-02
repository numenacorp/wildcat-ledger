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
exports.GenerateApiKey = void 0;
const common_1 = require("@nestjs/common");
const crypto = require("crypto");
const ApiKey_model_1 = require("../models/ApiKey.model");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const Auth_constants_1 = require("../Auth.constants");
const Auth_utils_1 = require("../Auth.utils");
let GenerateApiKey = class GenerateApiKey {
    constructor(tenancyContext, apiKeyModel) {
        this.tenancyContext = tenancyContext;
        this.apiKeyModel = apiKeyModel;
    }
    async generate(name) {
        const tenant = await this.tenancyContext.getTenant();
        const user = await this.tenancyContext.getSystemUser();
        const key = `${Auth_constants_1.AuthApiKeyPrefix}${crypto.randomBytes(48).toString('hex')}`;
        const apiKeyRecord = await this.apiKeyModel.query().insert({
            keyHash: (0, Auth_utils_1.hashApiKey)(key),
            keyPrefix: (0, Auth_utils_1.getApiKeyPrefix)(key),
            name,
            tenantId: tenant.id,
            userId: user.id,
            createdAt: new Date(),
            revokedAt: null,
        });
        return { key, id: apiKeyRecord.id };
    }
    async revoke(apiKeyId) {
        const tenant = await this.tenancyContext.getTenant();
        const affected = await this.apiKeyModel
            .query()
            .where({ id: apiKeyId, tenantId: tenant.id })
            .patch({ revokedAt: new Date() });
        if (affected === 0) {
            throw new common_1.NotFoundException('API key not found.');
        }
        return { id: apiKeyId, revoked: true };
    }
};
exports.GenerateApiKey = GenerateApiKey;
exports.GenerateApiKey = GenerateApiKey = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(ApiKey_model_1.ApiKeyModel.name)),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext, Object])
], GenerateApiKey);
//# sourceMappingURL=GenerateApiKey.service.js.map