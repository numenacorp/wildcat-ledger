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
exports.InvoicePaymentTransactionDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class InvoicePaymentTransactionDto {
}
exports.InvoicePaymentTransactionDto = InvoicePaymentTransactionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The invoice ID', example: 1 }),
    __metadata("design:type", Number)
], InvoicePaymentTransactionDto.prototype, "invoiceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The payment receive ID', example: 1 }),
    __metadata("design:type", Number)
], InvoicePaymentTransactionDto.prototype, "paymentReceiveId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The payment date', example: '2024-03-15' }),
    __metadata("design:type", String)
], InvoicePaymentTransactionDto.prototype, "paymentDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted payment date',
        example: '15/03/2024',
    }),
    __metadata("design:type", String)
], InvoicePaymentTransactionDto.prototype, "formattedPaymentDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The payment amount', example: 1000 }),
    __metadata("design:type", Number)
], InvoicePaymentTransactionDto.prototype, "paymentAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted payment amount',
        example: '$1,000.00',
    }),
    __metadata("design:type", String)
], InvoicePaymentTransactionDto.prototype, "formattedPaymentAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The currency code', example: 'USD' }),
    __metadata("design:type", String)
], InvoicePaymentTransactionDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payment receive number',
        example: 'RCV-001',
    }),
    __metadata("design:type", String)
], InvoicePaymentTransactionDto.prototype, "paymentNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payment reference no.',
        example: 'REF-001',
        nullable: true,
    }),
    __metadata("design:type", String)
], InvoicePaymentTransactionDto.prototype, "paymentReferenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The invoice number', example: 'INV-001' }),
    __metadata("design:type", String)
], InvoicePaymentTransactionDto.prototype, "invoiceNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The invoice reference no.',
        example: 'REF-002',
        nullable: true,
    }),
    __metadata("design:type", String)
], InvoicePaymentTransactionDto.prototype, "invoiceReferenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The deposit account ID', example: 5 }),
    __metadata("design:type", Number)
], InvoicePaymentTransactionDto.prototype, "depositAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The deposit account name',
        example: 'Undeposited Funds',
    }),
    __metadata("design:type", String)
], InvoicePaymentTransactionDto.prototype, "depositAccountName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The deposit account slug',
        example: 'undeposited-funds',
    }),
    __metadata("design:type", String)
], InvoicePaymentTransactionDto.prototype, "depositAccountSlug", void 0);
//# sourceMappingURL=InvoicePaymentTransactionResponse.dto.js.map