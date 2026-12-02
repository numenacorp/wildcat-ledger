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
exports.CreateStripeCheckoutSessionResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class CreateStripeCheckoutSessionResponseDto {
}
exports.CreateStripeCheckoutSessionResponseDto = CreateStripeCheckoutSessionResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Stripe checkout session ID',
        example: 'cs_test_xxx',
    }),
    __metadata("design:type", String)
], CreateStripeCheckoutSessionResponseDto.prototype, "sessionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Stripe publishable key for the client',
        example: 'pk_test_xxx',
    }),
    __metadata("design:type", String)
], CreateStripeCheckoutSessionResponseDto.prototype, "publishableKey", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'URL to redirect the customer to complete checkout',
        example: 'https://checkout.stripe.com/c/pay/cs_test_xxx',
    }),
    __metadata("design:type", String)
], CreateStripeCheckoutSessionResponseDto.prototype, "redirectTo", void 0);
//# sourceMappingURL=CreateStripeCheckoutSessionResponse.dto.js.map