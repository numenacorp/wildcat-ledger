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
exports.GetSubscriptionPlansResponseDto = exports.SubscriptionPlanGroupResponseDto = exports.SubscriptionPlanFeatureResponseDto = exports.SubscriptionPlanPriceResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class SubscriptionPlanPriceResponseDto {
}
exports.SubscriptionPlanPriceResponseDto = SubscriptionPlanPriceResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'capital-basic-monthly' }),
    __metadata("design:type", String)
], SubscriptionPlanPriceResponseDto.prototype, "slug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'month' }),
    __metadata("design:type", String)
], SubscriptionPlanPriceResponseDto.prototype, "interval", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], SubscriptionPlanPriceResponseDto.prototype, "intervalCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 10 }),
    __metadata("design:type", Number)
], SubscriptionPlanPriceResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '$10' }),
    __metadata("design:type", String)
], SubscriptionPlanPriceResponseDto.prototype, "amountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Per month' }),
    __metadata("design:type", String)
], SubscriptionPlanPriceResponseDto.prototype, "priceLabel", void 0);
class SubscriptionPlanFeatureResponseDto {
}
exports.SubscriptionPlanFeatureResponseDto = SubscriptionPlanFeatureResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Unlimited Sale Invoices' }),
    __metadata("design:type", String)
], SubscriptionPlanFeatureResponseDto.prototype, "text", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'Feature description' }),
    __metadata("design:type", String)
], SubscriptionPlanFeatureResponseDto.prototype, "hint", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'Feature label' }),
    __metadata("design:type", String)
], SubscriptionPlanFeatureResponseDto.prototype, "hintLabel", void 0);
class SubscriptionPlanGroupResponseDto {
}
exports.SubscriptionPlanGroupResponseDto = SubscriptionPlanGroupResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'capital-basic' }),
    __metadata("design:type", String)
], SubscriptionPlanGroupResponseDto.prototype, "slug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Capital Basic' }),
    __metadata("design:type", String)
], SubscriptionPlanGroupResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Good for service businesses that just started.',
    }),
    __metadata("design:type", String)
], SubscriptionPlanGroupResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [SubscriptionPlanFeatureResponseDto] }),
    __metadata("design:type", Array)
], SubscriptionPlanGroupResponseDto.prototype, "features", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: false }),
    __metadata("design:type", Boolean)
], SubscriptionPlanGroupResponseDto.prototype, "featured", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [SubscriptionPlanPriceResponseDto] }),
    __metadata("design:type", Array)
], SubscriptionPlanGroupResponseDto.prototype, "prices", void 0);
let GetSubscriptionPlansResponseDto = class GetSubscriptionPlansResponseDto {
};
exports.GetSubscriptionPlansResponseDto = GetSubscriptionPlansResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [SubscriptionPlanGroupResponseDto] }),
    __metadata("design:type", Array)
], GetSubscriptionPlansResponseDto.prototype, "plans", void 0);
exports.GetSubscriptionPlansResponseDto = GetSubscriptionPlansResponseDto = __decorate([
    (0, swagger_1.ApiExtraModels)(SubscriptionPlanFeatureResponseDto, SubscriptionPlanPriceResponseDto)
], GetSubscriptionPlansResponseDto);
//# sourceMappingURL=SubscriptionPlansResponse.dto.js.map