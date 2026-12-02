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
exports.SubscriptionResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class SubscriptionResponseDto {
}
exports.SubscriptionResponseDto = SubscriptionResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'main' }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "slug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'active',
        enum: ['active', 'inactive', 'on_trial', 'canceled', 'past_due'],
    }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], SubscriptionResponseDto.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: false }),
    __metadata("design:type", Boolean)
], SubscriptionResponseDto.prototype, "inactive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: false }),
    __metadata("design:type", Boolean)
], SubscriptionResponseDto.prototype, "onTrial", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: false }),
    __metadata("design:type", Boolean)
], SubscriptionResponseDto.prototype, "canceled", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: false }),
    __metadata("design:type", Boolean)
], SubscriptionResponseDto.prototype, "ended", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the subscription will cancel at the period end.',
        example: false,
    }),
    __metadata("design:type", Boolean)
], SubscriptionResponseDto.prototype, "cancelAtPeriodEnd", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'The raw Stripe subscription status.',
        example: 'active',
        nullable: true,
    }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "stripeStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'succeed', enum: ['succeed', 'failed'] }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "paymentStatus", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '2024-01-01T00:00:00.000Z', nullable: true }),
    __metadata("design:type", Date)
], SubscriptionResponseDto.prototype, "startsAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '2024-02-01T00:00:00.000Z', nullable: true }),
    __metadata("design:type", Date)
], SubscriptionResponseDto.prototype, "endsAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: null, nullable: true }),
    __metadata("design:type", Date)
], SubscriptionResponseDto.prototype, "canceledAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '2024-01-07T00:00:00.000Z', nullable: true }),
    __metadata("design:type", Date)
], SubscriptionResponseDto.prototype, "trialEndsAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Active' }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "statusFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: null, nullable: true }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "canceledAtFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Jan 1, 2024', nullable: true }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "endsAtFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Jan 1, 2024', nullable: true }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "startsAtFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: null, nullable: true }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "trialStartsAtFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Jan 7, 2024', nullable: true }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "trialEndsAtFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Standard' }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "planName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'standard' }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "planSlug", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        example: 'Good for service businesses that just started.',
        nullable: true,
    }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "planDescription", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 10 }),
    __metadata("design:type", Number)
], SubscriptionResponseDto.prototype, "planPrice", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'USD' }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "planPriceCurrency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '$10' }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "planPriceFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'month' }),
    __metadata("design:type", String)
], SubscriptionResponseDto.prototype, "planPeriod", void 0);
//# sourceMappingURL=SubscriptionResponse.dto.js.map