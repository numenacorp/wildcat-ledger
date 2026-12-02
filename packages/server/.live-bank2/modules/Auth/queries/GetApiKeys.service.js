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
exports.GetApiKeysService = void 0;
const common_1 = require("@nestjs/common");
const ApiKey_model_1 = require("../models/ApiKey.model");
const GetApiKeys_transformer_1 = require("./GetApiKeys.transformer");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let GetApiKeysService = class GetApiKeysService {
    constructor(injectableTransformer, tenancyContext, apiKeyModel) {
        this.injectableTransformer = injectableTransformer;
        this.tenancyContext = tenancyContext;
        this.apiKeyModel = apiKeyModel;
    }
    async getApiKeys() {
        const tenant = await this.tenancyContext.getTenant();
        const apiKeys = await this.apiKeyModel
            .query()
            .modify('notRevoked')
            .where({ tenantId: tenant.id });
        return this.injectableTransformer.transform(apiKeys, new GetApiKeys_transformer_1.GetApiKeysTransformer());
    }
};
exports.GetApiKeysService = GetApiKeysService;
exports.GetApiKeysService = GetApiKeysService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(ApiKey_model_1.ApiKeyModel.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable,
        TenancyContext_service_1.TenancyContext, Object])
], GetApiKeysService);
//# sourceMappingURL=GetApiKeys.service.js.map