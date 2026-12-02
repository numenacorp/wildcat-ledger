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
exports.ApiKeyListResponseDto = exports.ApiKeyListItemDto = exports.ApiKeyRevokeResponseDto = exports.ApiKeyResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class ApiKeyResponseDto {
}
exports.ApiKeyResponseDto = ApiKeyResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'API key ID' }),
    __metadata("design:type", Number)
], ApiKeyResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'bc_1234567890abcdef',
        description: 'The API key string. Returned only once when the key is created.',
    }),
    __metadata("design:type", String)
], ApiKeyResponseDto.prototype, "key", void 0);
class ApiKeyRevokeResponseDto {
}
exports.ApiKeyRevokeResponseDto = ApiKeyRevokeResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'API key ID' }),
    __metadata("design:type", Number)
], ApiKeyRevokeResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: true,
        description: 'Whether the API key was revoked',
    }),
    __metadata("design:type", Boolean)
], ApiKeyRevokeResponseDto.prototype, "revoked", void 0);
class ApiKeyListItemDto {
}
exports.ApiKeyListItemDto = ApiKeyListItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'API key ID' }),
    __metadata("design:type", Number)
], ApiKeyListItemDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'My API Key', description: 'API key name' }),
    __metadata("design:type", String)
], ApiKeyListItemDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'bc_1234...',
        description: 'Masked API key prefix',
    }),
    __metadata("design:type", String)
], ApiKeyListItemDto.prototype, "token", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2024-01-01T00:00:00.000Z',
        description: 'Creation date',
    }),
    __metadata("design:type", Date)
], ApiKeyListItemDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2024-12-31T23:59:59.000Z',
        required: false,
        description: 'Expiration date',
    }),
    __metadata("design:type", Date)
], ApiKeyListItemDto.prototype, "expiresAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: false, description: 'Whether the key is revoked' }),
    __metadata("design:type", Boolean)
], ApiKeyListItemDto.prototype, "revoked", void 0);
class ApiKeyListResponseDto {
}
exports.ApiKeyListResponseDto = ApiKeyListResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [ApiKeyListItemDto] }),
    __metadata("design:type", Array)
], ApiKeyListResponseDto.prototype, "data", void 0);
//# sourceMappingURL=ApiKey.dto.js.map