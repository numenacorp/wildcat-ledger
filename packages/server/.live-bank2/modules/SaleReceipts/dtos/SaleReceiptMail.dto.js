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
exports.SaleReceiptHtmlContentResponseDto = exports.SaleReceiptSendMailBodyDto = exports.SaleReceiptMailResponseDto = exports.SaleReceiptMailEntryDto = exports.AddressItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class AddressItemDto {
}
exports.AddressItemDto = AddressItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The email label', example: 'John Doe' }),
    __metadata("design:type", String)
], AddressItemDto.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The email address',
        example: 'john@example.com',
    }),
    __metadata("design:type", String)
], AddressItemDto.prototype, "mail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether this is the primary email',
        example: true,
        required: false,
    }),
    __metadata("design:type", Boolean)
], AddressItemDto.prototype, "primary", void 0);
class SaleReceiptMailEntryDto {
}
exports.SaleReceiptMailEntryDto = SaleReceiptMailEntryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The item name', example: 'Product A' }),
    __metadata("design:type", String)
], SaleReceiptMailEntryDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The quantity', example: 2 }),
    __metadata("design:type", Number)
], SaleReceiptMailEntryDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted quantity', example: '2.00' }),
    __metadata("design:type", String)
], SaleReceiptMailEntryDto.prototype, "quantityFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The rate/price', example: 100 }),
    __metadata("design:type", Number)
], SaleReceiptMailEntryDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted rate', example: '$100.00' }),
    __metadata("design:type", String)
], SaleReceiptMailEntryDto.prototype, "rateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The total amount', example: 200 }),
    __metadata("design:type", Number)
], SaleReceiptMailEntryDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted total', example: '$200.00' }),
    __metadata("design:type", String)
], SaleReceiptMailEntryDto.prototype, "totalFormatted", void 0);
class SaleReceiptMailResponseDto {
}
exports.SaleReceiptMailResponseDto = SaleReceiptMailResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to attach the receipt PDF',
        example: true,
    }),
    __metadata("design:type", Boolean)
], SaleReceiptMailResponseDto.prototype, "attachReceipt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The closed date',
        example: '2024-01-15',
    }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "closedAtDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted closed date',
        example: 'Jan 15, 2024',
    }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "closedAtDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The company name', example: 'Acme Corp' }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "companyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The customer name', example: 'John Doe' }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "customerName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Format arguments for the message',
        type: 'object',
    }),
    __metadata("design:type", Object)
], SaleReceiptMailResponseDto.prototype, "formatArgs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'From email addresses',
        type: [String],
        example: ['noreply@example.com'],
    }),
    __metadata("design:type", Array)
], SaleReceiptMailResponseDto.prototype, "from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'From email options', type: [AddressItemDto] }),
    __metadata("design:type", Array)
], SaleReceiptMailResponseDto.prototype, "fromOptions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The email message body',
        example: 'Please find your receipt attached.',
    }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The receipt date',
        example: '2024-01-15',
    }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "receiptDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted receipt date',
        example: 'Jan 15, 2024',
    }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "receiptDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The email subject',
        example: 'Your Receipt from Acme Corp',
    }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "subject", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The subtotal amount', example: 200 }),
    __metadata("design:type", Number)
], SaleReceiptMailResponseDto.prototype, "subtotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted subtotal', example: '$200.00' }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "subtotalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'To email addresses',
        type: [String],
        example: ['customer@example.com'],
    }),
    __metadata("design:type", Array)
], SaleReceiptMailResponseDto.prototype, "to", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'To email options', type: [AddressItemDto] }),
    __metadata("design:type", Array)
], SaleReceiptMailResponseDto.prototype, "toOptions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The discount amount', example: 20 }),
    __metadata("design:type", Number)
], SaleReceiptMailResponseDto.prototype, "discountAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted discount amount',
        example: '$20.00',
    }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "discountAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The discount label', example: 'Discount (10%)' }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "discountLabel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The discount percentage',
        example: 10,
        nullable: true,
    }),
    __metadata("design:type", Number)
], SaleReceiptMailResponseDto.prototype, "discountPercentage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted discount percentage',
        example: '10%',
    }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "discountPercentageFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The adjustment amount', example: 0 }),
    __metadata("design:type", Number)
], SaleReceiptMailResponseDto.prototype, "adjustment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted adjustment', example: '$0.00' }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "adjustmentFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The total amount', example: 180 }),
    __metadata("design:type", Number)
], SaleReceiptMailResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted total', example: '$180.00' }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "totalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The company logo URI',
        example: 'https://example.com/logo.png',
        nullable: true,
    }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "companyLogoUri", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The primary color',
        example: '#0066cc',
        nullable: true,
    }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "primaryColor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The receipt entries',
        type: [SaleReceiptMailEntryDto],
    }),
    __metadata("design:type", Array)
], SaleReceiptMailResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The receipt number', example: 'SR-2024-001' }),
    __metadata("design:type", String)
], SaleReceiptMailResponseDto.prototype, "receiptNumber", void 0);
class SaleReceiptSendMailBodyDto {
}
exports.SaleReceiptSendMailBodyDto = SaleReceiptSendMailBodyDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to attach the receipt PDF',
        example: true,
        required: false,
    }),
    __metadata("design:type", Boolean)
], SaleReceiptSendMailBodyDto.prototype, "attachReceipt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'From email address',
        example: 'noreply@example.com',
        required: false,
    }),
    __metadata("design:type", String)
], SaleReceiptSendMailBodyDto.prototype, "from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'To email addresses',
        type: [String],
        example: ['customer@example.com'],
        required: false,
    }),
    __metadata("design:type", Array)
], SaleReceiptSendMailBodyDto.prototype, "to", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'CC email addresses',
        type: [String],
        example: [],
        required: false,
    }),
    __metadata("design:type", Array)
], SaleReceiptSendMailBodyDto.prototype, "cc", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'BCC email addresses',
        type: [String],
        example: [],
        required: false,
    }),
    __metadata("design:type", Array)
], SaleReceiptSendMailBodyDto.prototype, "bcc", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The email subject',
        example: 'Your Receipt',
        required: false,
    }),
    __metadata("design:type", String)
], SaleReceiptSendMailBodyDto.prototype, "subject", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The email message body',
        example: 'Please find your receipt attached.',
        required: false,
    }),
    __metadata("design:type", String)
], SaleReceiptSendMailBodyDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Format arguments',
        type: 'object',
        required: false,
    }),
    __metadata("design:type", Object)
], SaleReceiptSendMailBodyDto.prototype, "formatArgs", void 0);
class SaleReceiptHtmlContentResponseDto {
}
exports.SaleReceiptHtmlContentResponseDto = SaleReceiptHtmlContentResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The HTML content of the receipt',
        example: '<html>...</html>',
    }),
    __metadata("design:type", String)
], SaleReceiptHtmlContentResponseDto.prototype, "htmlContent", void 0);
//# sourceMappingURL=SaleReceiptMail.dto.js.map