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
exports.EditWebhookDto = exports.CreateWebhookDto = exports.WebhookHeaderDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class WebhookHeaderDto {
}
exports.WebhookHeaderDto = WebhookHeaderDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ description: 'Name of the header parameter.' }),
    __metadata("design:type", String)
], WebhookHeaderDto.prototype, "param_name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ description: 'Value of the header parameter.' }),
    __metadata("design:type", String)
], WebhookHeaderDto.prototype, "param_value", void 0);
class CreateWebhookDto {
}
exports.CreateWebhookDto = CreateWebhookDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'Name of the webhook.',
        example: 'Invoice Webhook',
    }),
    __metadata("design:type", String)
], CreateWebhookDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'Target URL for the webhook callback.',
        example: 'https://example.com/webhook',
    }),
    __metadata("design:type", String)
], CreateWebhookDto.prototype, "url", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'Entity type the webhook subscribes to.',
        example: 'sale_invoice',
    }),
    __metadata("design:type", String)
], CreateWebhookDto.prototype, "entity", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, swagger_1.ApiProperty)({
        description: 'List of events that trigger this webhook.',
        example: ['created', 'edited', 'deleted'],
    }),
    __metadata("design:type", Array)
], CreateWebhookDto.prototype, "events", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(['POST', 'PUT', 'DELETE']),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'HTTP method for the webhook.',
        example: 'POST',
        default: 'POST',
    }),
    __metadata("design:type", String)
], CreateWebhookDto.prototype, "method", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => WebhookHeaderDto),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Custom headers to include in the webhook request.',
        type: [WebhookHeaderDto],
    }),
    __metadata("design:type", Array)
], CreateWebhookDto.prototype, "headers", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Secret key for HMAC signature.',
        example: 'whsec_123456',
    }),
    __metadata("design:type", String)
], CreateWebhookDto.prototype, "secret", void 0);
class EditWebhookDto {
}
exports.EditWebhookDto = EditWebhookDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Name of the webhook.',
        example: 'Invoice Webhook',
    }),
    __metadata("design:type", String)
], EditWebhookDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Target URL for the webhook callback.',
        example: 'https://example.com/webhook',
    }),
    __metadata("design:type", String)
], EditWebhookDto.prototype, "url", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Entity type the webhook subscribes to.',
        example: 'sale_invoice',
    }),
    __metadata("design:type", String)
], EditWebhookDto.prototype, "entity", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'List of events that trigger this webhook.',
        example: ['created', 'edited', 'deleted'],
    }),
    __metadata("design:type", Array)
], EditWebhookDto.prototype, "events", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(['POST', 'PUT', 'DELETE']),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'HTTP method for the webhook.',
        example: 'POST',
    }),
    __metadata("design:type", String)
], EditWebhookDto.prototype, "method", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => WebhookHeaderDto),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Custom headers to include in the webhook request.',
        type: [WebhookHeaderDto],
    }),
    __metadata("design:type", Array)
], EditWebhookDto.prototype, "headers", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Secret key for HMAC signature.',
        example: 'whsec_123456',
    }),
    __metadata("design:type", String)
], EditWebhookDto.prototype, "secret", void 0);
//# sourceMappingURL=Webhook.dto.js.map