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
exports.WebhookResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class WebhookResponseDto {
}
exports.WebhookResponseDto = WebhookResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the webhook',
        example: 1,
    }),
    __metadata("design:type", Number)
], WebhookResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Name of the webhook.',
        example: 'Invoice Webhook',
    }),
    __metadata("design:type", String)
], WebhookResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Target URL for the webhook callback.',
        example: 'https://example.com/webhook',
    }),
    __metadata("design:type", String)
], WebhookResponseDto.prototype, "url", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Entity type the webhook subscribes to.',
        example: 'sale_invoice',
    }),
    __metadata("design:type", String)
], WebhookResponseDto.prototype, "entity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'List of events that trigger this webhook.',
        example: ['created', 'edited', 'deleted'],
    }),
    __metadata("design:type", Array)
], WebhookResponseDto.prototype, "events", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'HTTP method for the webhook.', example: 'POST' }),
    __metadata("design:type", String)
], WebhookResponseDto.prototype, "method", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Custom headers to include in the webhook request.',
        type: 'array',
    }),
    __metadata("design:type", Array)
], WebhookResponseDto.prototype, "headers", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Secret key for HMAC signature.',
        example: 'whsec_123456',
        nullable: true,
    }),
    __metadata("design:type", String)
], WebhookResponseDto.prototype, "secret", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the webhook is active.', example: true }),
    __metadata("design:type", Boolean)
], WebhookResponseDto.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Creation timestamp.',
        example: '2024-01-01T00:00:00.000Z',
    }),
    __metadata("design:type", String)
], WebhookResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Last update timestamp.',
        example: '2024-01-01T00:00:00.000Z',
    }),
    __metadata("design:type", String)
], WebhookResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=WebhookResponse.dto.js.map