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
exports.AuthApiKeysController = void 0;
const common_1 = require("@nestjs/common");
const GenerateApiKey_service_1 = require("./commands/GenerateApiKey.service");
const GetApiKeys_service_1 = require("./queries/GetApiKeys.service");
const swagger_1 = require("@nestjs/swagger");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const ApiKey_dto_1 = require("./dtos/ApiKey.dto");
const class_validator_1 = require("class-validator");
const Validators_1 = require("../../common/decorators/Validators");
class GenerateApiKeyDto {
}
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    (0, swagger_1.ApiProperty)({
        description: 'Optional name for the API key',
        required: false,
        example: 'My API Key',
    }),
    __metadata("design:type", String)
], GenerateApiKeyDto.prototype, "name", void 0);
let AuthApiKeysController = class AuthApiKeysController {
    constructor(getApiKeysService, generateApiKeyService) {
        this.getApiKeysService = getApiKeysService;
        this.generateApiKeyService = generateApiKeyService;
    }
    async generate(body) {
        return this.generateApiKeyService.generate(body.name);
    }
    async revoke(id) {
        return this.generateApiKeyService.revoke(id);
    }
    async getApiKeys() {
        const data = await this.getApiKeysService.getApiKeys();
        return data;
    }
};
exports.AuthApiKeysController = AuthApiKeysController;
__decorate([
    (0, common_1.Post)('generate'),
    (0, swagger_1.ApiOperation)({ summary: 'Generate a new API key' }),
    (0, swagger_1.ApiBody)({ type: GenerateApiKeyDto }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'The generated API key',
        type: ApiKey_dto_1.ApiKeyResponseDto,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GenerateApiKeyDto]),
    __metadata("design:returntype", Promise)
], AuthApiKeysController.prototype, "generate", null);
__decorate([
    (0, common_1.Put)(':id/revoke'),
    (0, swagger_1.ApiOperation)({ summary: 'Revoke an API key' }),
    (0, swagger_1.ApiParam)({ name: 'id', type: Number, description: 'API key ID' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'API key revoked',
        type: ApiKey_dto_1.ApiKeyRevokeResponseDto,
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], AuthApiKeysController.prototype, "revoke", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all API keys for the current tenant' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'List of API keys',
        schema: {
            type: 'array',
            items: {
                $ref: (0, swagger_1.getSchemaPath)(ApiKey_dto_1.ApiKeyListItemDto),
            },
        },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AuthApiKeysController.prototype, "getApiKeys", null);
exports.AuthApiKeysController = AuthApiKeysController = __decorate([
    (0, common_1.Controller)('api-keys'),
    (0, swagger_1.ApiTags)('Api keys'),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, swagger_1.ApiExtraModels)(ApiKey_dto_1.ApiKeyResponseDto, ApiKey_dto_1.ApiKeyRevokeResponseDto, ApiKey_dto_1.ApiKeyListResponseDto),
    __metadata("design:paramtypes", [GetApiKeys_service_1.GetApiKeysService,
        GenerateApiKey_service_1.GenerateApiKey])
], AuthApiKeysController);
//# sourceMappingURL=AuthApiKeys.controllers.js.map