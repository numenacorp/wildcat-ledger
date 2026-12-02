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
exports.GetInvoicePaymentLinkResponseWrapperDto = exports.GetInvoicePaymentLinkResponseDto = exports.PaymentLinkBrandingTemplateDto = exports.PaymentLinkTaxEntryDto = exports.PaymentLinkEntryDto = exports.PaymentLinkOrganizationDto = exports.PaymentLinkAddressDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class PaymentLinkAddressDto {
}
exports.PaymentLinkAddressDto = PaymentLinkAddressDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Address line 1' }),
    __metadata("design:type", String)
], PaymentLinkAddressDto.prototype, "address1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Address line 2' }),
    __metadata("design:type", String)
], PaymentLinkAddressDto.prototype, "address2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Postal code' }),
    __metadata("design:type", String)
], PaymentLinkAddressDto.prototype, "postalCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'City' }),
    __metadata("design:type", String)
], PaymentLinkAddressDto.prototype, "city", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'State or province' }),
    __metadata("design:type", String)
], PaymentLinkAddressDto.prototype, "stateProvince", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Phone number' }),
    __metadata("design:type", String)
], PaymentLinkAddressDto.prototype, "phone", void 0);
class PaymentLinkOrganizationDto {
}
exports.PaymentLinkOrganizationDto = PaymentLinkOrganizationDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'object', description: 'Organization address' }),
    __metadata("design:type", Object)
], PaymentLinkOrganizationDto.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Organization name' }),
    __metadata("design:type", String)
], PaymentLinkOrganizationDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Primary brand color' }),
    __metadata("design:type", String)
], PaymentLinkOrganizationDto.prototype, "primaryColor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Logo URI' }),
    __metadata("design:type", String)
], PaymentLinkOrganizationDto.prototype, "logoUri", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted address text' }),
    __metadata("design:type", String)
], PaymentLinkOrganizationDto.prototype, "addressTextFormatted", void 0);
class PaymentLinkEntryDto {
}
exports.PaymentLinkEntryDto = PaymentLinkEntryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Line item description' }),
    __metadata("design:type", String)
], PaymentLinkEntryDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item name' }),
    __metadata("design:type", String)
], PaymentLinkEntryDto.prototype, "itemName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Quantity' }),
    __metadata("design:type", Number)
], PaymentLinkEntryDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted quantity' }),
    __metadata("design:type", String)
], PaymentLinkEntryDto.prototype, "quantityFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unit rate' }),
    __metadata("design:type", Number)
], PaymentLinkEntryDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted rate' }),
    __metadata("design:type", String)
], PaymentLinkEntryDto.prototype, "rateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Line total' }),
    __metadata("design:type", Number)
], PaymentLinkEntryDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted total' }),
    __metadata("design:type", String)
], PaymentLinkEntryDto.prototype, "totalFormatted", void 0);
class PaymentLinkTaxEntryDto {
}
exports.PaymentLinkTaxEntryDto = PaymentLinkTaxEntryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tax name' }),
    __metadata("design:type", String)
], PaymentLinkTaxEntryDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tax rate amount' }),
    __metadata("design:type", Number)
], PaymentLinkTaxEntryDto.prototype, "taxRateAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted tax rate amount' }),
    __metadata("design:type", String)
], PaymentLinkTaxEntryDto.prototype, "taxRateAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tax rate code' }),
    __metadata("design:type", String)
], PaymentLinkTaxEntryDto.prototype, "taxRateCode", void 0);
class PaymentLinkBrandingTemplateDto {
}
exports.PaymentLinkBrandingTemplateDto = PaymentLinkBrandingTemplateDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Company logo URI' }),
    __metadata("design:type", String)
], PaymentLinkBrandingTemplateDto.prototype, "companyLogoUri", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Primary color' }),
    __metadata("design:type", String)
], PaymentLinkBrandingTemplateDto.prototype, "primaryColor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Secondary color', required: false }),
    __metadata("design:type", String)
], PaymentLinkBrandingTemplateDto.prototype, "secondaryColor", void 0);
class GetInvoicePaymentLinkResponseDto {
}
exports.GetInvoicePaymentLinkResponseDto = GetInvoicePaymentLinkResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Amount due' }),
    __metadata("design:type", Number)
], GetInvoicePaymentLinkResponseDto.prototype, "dueAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted amount due' }),
    __metadata("design:type", String)
], GetInvoicePaymentLinkResponseDto.prototype, "dueAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Due date' }),
    __metadata("design:type", String)
], GetInvoicePaymentLinkResponseDto.prototype, "dueDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted due date' }),
    __metadata("design:type", String)
], GetInvoicePaymentLinkResponseDto.prototype, "dueDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted invoice date' }),
    __metadata("design:type", String)
], GetInvoicePaymentLinkResponseDto.prototype, "invoiceDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Invoice number' }),
    __metadata("design:type", String)
], GetInvoicePaymentLinkResponseDto.prototype, "invoiceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Payment amount' }),
    __metadata("design:type", Number)
], GetInvoicePaymentLinkResponseDto.prototype, "paymentAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted payment amount' }),
    __metadata("design:type", String)
], GetInvoicePaymentLinkResponseDto.prototype, "paymentAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Subtotal' }),
    __metadata("design:type", Number)
], GetInvoicePaymentLinkResponseDto.prototype, "subtotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted subtotal' }),
    __metadata("design:type", String)
], GetInvoicePaymentLinkResponseDto.prototype, "subtotalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted subtotal in local currency' }),
    __metadata("design:type", String)
], GetInvoicePaymentLinkResponseDto.prototype, "subtotalLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total amount' }),
    __metadata("design:type", Number)
], GetInvoicePaymentLinkResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted total' }),
    __metadata("design:type", String)
], GetInvoicePaymentLinkResponseDto.prototype, "totalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted total in local currency' }),
    __metadata("design:type", String)
], GetInvoicePaymentLinkResponseDto.prototype, "totalLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Customer name' }),
    __metadata("design:type", String)
], GetInvoicePaymentLinkResponseDto.prototype, "customerName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Invoice message' }),
    __metadata("design:type", String)
], GetInvoicePaymentLinkResponseDto.prototype, "invoiceMessage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Terms and conditions' }),
    __metadata("design:type", String)
], GetInvoicePaymentLinkResponseDto.prototype, "termsConditions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [PaymentLinkEntryDto],
        description: 'Invoice line entries',
    }),
    __metadata("design:type", Array)
], GetInvoicePaymentLinkResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [PaymentLinkTaxEntryDto], description: 'Tax entries' }),
    __metadata("design:type", Array)
], GetInvoicePaymentLinkResponseDto.prototype, "taxes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: PaymentLinkBrandingTemplateDto,
        description: 'Branding template',
    }),
    __metadata("design:type", PaymentLinkBrandingTemplateDto)
], GetInvoicePaymentLinkResponseDto.prototype, "brandingTemplate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: PaymentLinkOrganizationDto,
        description: 'Organization metadata',
    }),
    __metadata("design:type", PaymentLinkOrganizationDto)
], GetInvoicePaymentLinkResponseDto.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether Stripe is available as payment method' }),
    __metadata("design:type", Boolean)
], GetInvoicePaymentLinkResponseDto.prototype, "hasStripePaymentMethod", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether invoice has receivable balance' }),
    __metadata("design:type", Boolean)
], GetInvoicePaymentLinkResponseDto.prototype, "isReceivable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted customer address' }),
    __metadata("design:type", String)
], GetInvoicePaymentLinkResponseDto.prototype, "formattedCustomerAddress", void 0);
class GetInvoicePaymentLinkResponseWrapperDto {
}
exports.GetInvoicePaymentLinkResponseWrapperDto = GetInvoicePaymentLinkResponseWrapperDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: GetInvoicePaymentLinkResponseDto,
        description: 'Payment link invoice metadata',
    }),
    __metadata("design:type", GetInvoicePaymentLinkResponseDto)
], GetInvoicePaymentLinkResponseWrapperDto.prototype, "data", void 0);
//# sourceMappingURL=GetInvoicePaymentLinkResponse.dto.js.map