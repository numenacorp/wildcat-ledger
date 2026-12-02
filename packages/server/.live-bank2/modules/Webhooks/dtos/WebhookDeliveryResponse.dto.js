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
exports.WebhookDeliveryResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class WebhookDeliveryResponseDto {
}
exports.WebhookDeliveryResponseDto = WebhookDeliveryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the delivery log',
        example: 1,
    }),
    __metadata("design:type", Number)
], WebhookDeliveryResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID of the associated webhook', example: 1 }),
    __metadata("design:type", Number)
], WebhookDeliveryResponseDto.prototype, "webhookId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The event type that was delivered.',
        example: 'sale_invoice.created',
    }),
    __metadata("design:type", String)
], WebhookDeliveryResponseDto.prototype, "eventType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The payload that was sent.', type: 'object' }),
    __metadata("design:type", Object)
], WebhookDeliveryResponseDto.prototype, "payload", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'HTTP response status code.',
        example: 200,
        nullable: true,
    }),
    __metadata("design:type", Number)
], WebhookDeliveryResponseDto.prototype, "responseStatus", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'HTTP response body.',
        example: 'OK',
        nullable: true,
    }),
    __metadata("design:type", String)
], WebhookDeliveryResponseDto.prototype, "responseBody", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Number of delivery attempts.', example: 1 }),
    __metadata("design:type", Number)
], WebhookDeliveryResponseDto.prototype, "attemptCount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Error message if delivery failed.',
        example: 'Connection timeout',
        nullable: true,
    }),
    __metadata("design:type", String)
], WebhookDeliveryResponseDto.prototype, "errorMessage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Timestamp when the delivery succeeded.',
        example: '2024-01-01T00:00:00.000Z',
        nullable: true,
    }),
    __metadata("design:type", String)
], WebhookDeliveryResponseDto.prototype, "deliveredAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Creation timestamp.',
        example: '2024-01-01T00:00:00.000Z',
    }),
    __metadata("design:type", String)
], WebhookDeliveryResponseDto.prototype, "createdAt", void 0);
//# sourceMappingURL=WebhookDeliveryResponse.dto.js.map