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
exports.StripeSyncCheckoutSessionResponseDto = exports.StripeCheckoutSessionResponseDto = exports.StripeSessionResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class StripeSessionResponseDto {
}
exports.StripeSessionResponseDto = StripeSessionResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The hosted Stripe URL to redirect the user to',
        example: 'https://checkout.stripe.com/c/pay/cs_test_xxx',
    }),
    __metadata("design:type", String)
], StripeSessionResponseDto.prototype, "url", void 0);
class StripeCheckoutSessionResponseDto extends StripeSessionResponseDto {
}
exports.StripeCheckoutSessionResponseDto = StripeCheckoutSessionResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Stripe Checkout Session id',
        example: 'cs_test_xxx',
    }),
    __metadata("design:type", String)
], StripeCheckoutSessionResponseDto.prototype, "sessionId", void 0);
class StripeSyncCheckoutSessionResponseDto {
}
exports.StripeSyncCheckoutSessionResponseDto = StripeSyncCheckoutSessionResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'synced' }),
    __metadata("design:type", String)
], StripeSyncCheckoutSessionResponseDto.prototype, "status", void 0);
//# sourceMappingURL=StripeSessionResponse.dto.js.map