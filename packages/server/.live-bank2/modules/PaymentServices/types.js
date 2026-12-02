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
exports.PaymentMethodMutationResponseDto = exports.PaymentIntegrationDto = exports.GetPaymentMethodsStateDto = exports.StripePaymentMethodsStateDto = exports.EditPaymentMethodDTO = exports.EditPaymentMethodOptionsDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class EditPaymentMethodOptionsDto {
}
exports.EditPaymentMethodOptionsDto = EditPaymentMethodOptionsDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Linked bank account id',
        example: 12,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], EditPaymentMethodOptionsDto.prototype, "bankAccountId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Linked clearing account id',
        example: 34,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], EditPaymentMethodOptionsDto.prototype, "clearningAccountId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether Visa is displayed at checkout.',
        example: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EditPaymentMethodOptionsDto.prototype, "showVisa", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether MasterCard is displayed at checkout.',
        example: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EditPaymentMethodOptionsDto.prototype, "showMasterCard", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether Discover is displayed at checkout.',
        example: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EditPaymentMethodOptionsDto.prototype, "showDiscover", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether American Express is displayed at checkout.',
        example: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EditPaymentMethodOptionsDto.prototype, "showAmer", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether JCB is displayed at checkout.',
        example: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EditPaymentMethodOptionsDto.prototype, "showJcb", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether Diners is displayed at checkout.',
        example: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EditPaymentMethodOptionsDto.prototype, "showDiners", void 0);
class EditPaymentMethodDTO {
}
exports.EditPaymentMethodDTO = EditPaymentMethodDTO;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => EditPaymentMethodOptionsDto),
    (0, swagger_1.ApiPropertyOptional)({
        type: () => EditPaymentMethodOptionsDto,
        description: 'Edit payment method options',
    }),
    __metadata("design:type", EditPaymentMethodOptionsDto)
], EditPaymentMethodDTO.prototype, "options", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Payment method name',
        example: 'Stripe',
    }),
    __metadata("design:type", String)
], EditPaymentMethodDTO.prototype, "name", void 0);
class StripePaymentMethodsStateDto {
}
exports.StripePaymentMethodsStateDto = StripePaymentMethodsStateDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the Stripe account record exists.',
        example: true,
    }),
    __metadata("design:type", Boolean)
], StripePaymentMethodsStateDto.prototype, "isStripeAccountCreated", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether Stripe payments are enabled.',
        example: true,
    }),
    __metadata("design:type", Boolean)
], StripePaymentMethodsStateDto.prototype, "isStripePaymentEnabled", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether Stripe payouts are enabled.',
        example: false,
    }),
    __metadata("design:type", Boolean)
], StripePaymentMethodsStateDto.prototype, "isStripePayoutEnabled", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether Stripe is enabled overall.',
        example: true,
    }),
    __metadata("design:type", Boolean)
], StripePaymentMethodsStateDto.prototype, "isStripeEnabled", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether Stripe is configured on the server (keys present).',
        example: true,
    }),
    __metadata("design:type", Boolean)
], StripePaymentMethodsStateDto.prototype, "isStripeServerConfigured", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Stripe account id, if connected.',
        example: 'acct_1MwQ...',
        nullable: true,
    }),
    __metadata("design:type", String)
], StripePaymentMethodsStateDto.prototype, "stripeAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Internal payment method id of the Stripe integration.',
        example: 5,
        nullable: true,
    }),
    __metadata("design:type", Number)
], StripePaymentMethodsStateDto.prototype, "stripePaymentMethodId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Stripe publishable key, if configured.',
        example: 'pk_live_...',
        nullable: true,
    }),
    __metadata("design:type", String)
], StripePaymentMethodsStateDto.prototype, "stripePublishableKey", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Stripe OAuth authorization link.',
        example: 'https://connect.stripe.com/...',
    }),
    __metadata("design:type", String)
], StripePaymentMethodsStateDto.prototype, "stripeAuthLink", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [String],
        description: 'Currencies supported by the Stripe integration.',
        example: ['USD', 'EUR'],
    }),
    __metadata("design:type", Array)
], StripePaymentMethodsStateDto.prototype, "stripeCurrencies", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Redirect URL after Stripe OAuth flow.',
        example: 'https://app.example.com/settings/payment',
        nullable: true,
    }),
    __metadata("design:type", String)
], StripePaymentMethodsStateDto.prototype, "stripeRedirectUrl", void 0);
class GetPaymentMethodsStateDto {
}
exports.GetPaymentMethodsStateDto = GetPaymentMethodsStateDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: () => StripePaymentMethodsStateDto,
        description: 'Stripe payment integration state.',
    }),
    __metadata("design:type", StripePaymentMethodsStateDto)
], GetPaymentMethodsStateDto.prototype, "stripe", void 0);
class PaymentIntegrationDto {
}
exports.PaymentIntegrationDto = PaymentIntegrationDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Payment integration id.', example: 5 }),
    __metadata("design:type", Number)
], PaymentIntegrationDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display name of the payment integration.',
        example: 'Stripe',
    }),
    __metadata("design:type", String)
], PaymentIntegrationDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Payment service key (e.g. "stripe").',
        example: 'stripe',
    }),
    __metadata("design:type", String)
], PaymentIntegrationDto.prototype, "service", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether payment processing is enabled.',
        example: true,
    }),
    __metadata("design:type", Boolean)
], PaymentIntegrationDto.prototype, "paymentEnabled", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether payout is enabled.',
        example: false,
    }),
    __metadata("design:type", Boolean)
], PaymentIntegrationDto.prototype, "payoutEnabled", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Connected account id at the provider.',
        example: 'acct_1MwQ...',
    }),
    __metadata("design:type", String)
], PaymentIntegrationDto.prototype, "accountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Provider-specific options (bank account id, clearing account id, card brand flags, ...).',
        type: 'object',
        additionalProperties: true,
        example: { bankAccountId: 12, clearingAccountId: 34 },
    }),
    __metadata("design:type", Object)
], PaymentIntegrationDto.prototype, "options", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Virtual attribute — true when both payment and payout are enabled.',
        example: false,
    }),
    __metadata("design:type", Boolean)
], PaymentIntegrationDto.prototype, "fullEnabled", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Human-readable service label. Present on the list endpoint (added by the transformer).',
        example: 'Stripe',
    }),
    __metadata("design:type", String)
], PaymentIntegrationDto.prototype, "serviceFormatted", void 0);
class PaymentMethodMutationResponseDto {
}
exports.PaymentMethodMutationResponseDto = PaymentMethodMutationResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Id of the affected payment method.',
        example: 7,
    }),
    __metadata("design:type", Number)
], PaymentMethodMutationResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Human-readable confirmation message.',
        example: 'The given payment method has been updated.',
    }),
    __metadata("design:type", String)
], PaymentMethodMutationResponseDto.prototype, "message", void 0);
//# sourceMappingURL=types.js.map