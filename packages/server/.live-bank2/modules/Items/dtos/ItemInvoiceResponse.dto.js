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
exports.ItemInvoiceResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class ItemInvoiceResponseDto {
}
exports.ItemInvoiceResponseDto = ItemInvoiceResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 123,
        description: 'The unique identifier of the invoice.',
    }),
    __metadata("design:type", Number)
], ItemInvoiceResponseDto.prototype, "invoiceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'INV-2024-001', description: 'The invoice number.' }),
    __metadata("design:type", String)
], ItemInvoiceResponseDto.prototype, "invoiceNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'REF-2024-001',
        description: 'The reference number of the invoice.',
    }),
    __metadata("design:type", String)
], ItemInvoiceResponseDto.prototype, "referenceNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2024-06-01',
        description: 'The date of the invoice.',
    }),
    __metadata("design:type", String)
], ItemInvoiceResponseDto.prototype, "invoiceDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '01/06/2024',
        description: 'The formatted date of the invoice.',
    }),
    __metadata("design:type", String)
], ItemInvoiceResponseDto.prototype, "formattedInvoiceDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1000,
        description: 'The amount of the invoice item.',
    }),
    __metadata("design:type", Number)
], ItemInvoiceResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '$1,000.00',
        description: 'The formatted amount of the invoice item.',
    }),
    __metadata("design:type", String)
], ItemInvoiceResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 5,
        description: 'The quantity of the item in the invoice.',
    }),
    __metadata("design:type", Number)
], ItemInvoiceResponseDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '5',
        description: 'The formatted quantity of the item in the invoice.',
    }),
    __metadata("design:type", String)
], ItemInvoiceResponseDto.prototype, "formattedQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 200,
        description: 'The rate of the item in the invoice.',
    }),
    __metadata("design:type", Number)
], ItemInvoiceResponseDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '$200.00',
        description: 'The formatted rate of the item in the invoice.',
    }),
    __metadata("design:type", String)
], ItemInvoiceResponseDto.prototype, "formattedRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Acme Corp',
        description: 'The display name of the customer.',
    }),
    __metadata("design:type", String)
], ItemInvoiceResponseDto.prototype, "customerDisplayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'USD',
        description: 'The currency code of the customer.',
    }),
    __metadata("design:type", String)
], ItemInvoiceResponseDto.prototype, "customerCurrencyCode", void 0);
//# sourceMappingURL=ItemInvoiceResponse.dto.js.map