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
exports.CreditNoteInvoiceToApplyResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class CreditNoteInvoiceToApplyResponseDto {
}
exports.CreditNoteInvoiceToApplyResponseDto = CreditNoteInvoiceToApplyResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], CreditNoteInvoiceToApplyResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'INV-0001' }),
    __metadata("design:type", String)
], CreditNoteInvoiceToApplyResponseDto.prototype, "invoiceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'REF-001', required: false, nullable: true }),
    __metadata("design:type", String)
], CreditNoteInvoiceToApplyResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-10' }),
    __metadata("design:type", String)
], CreditNoteInvoiceToApplyResponseDto.prototype, "invoiceDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-20' }),
    __metadata("design:type", String)
], CreditNoteInvoiceToApplyResponseDto.prototype, "dueDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'USD', required: false, nullable: true }),
    __metadata("design:type", String)
], CreditNoteInvoiceToApplyResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 500 }),
    __metadata("design:type", Number)
], CreditNoteInvoiceToApplyResponseDto.prototype, "balance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 500 }),
    __metadata("design:type", Number)
], CreditNoteInvoiceToApplyResponseDto.prototype, "dueAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0 }),
    __metadata("design:type", Number)
], CreditNoteInvoiceToApplyResponseDto.prototype, "paymentAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-10' }),
    __metadata("design:type", String)
], CreditNoteInvoiceToApplyResponseDto.prototype, "formattedInvoiceDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-20' }),
    __metadata("design:type", String)
], CreditNoteInvoiceToApplyResponseDto.prototype, "formattedDueDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '$500.00' }),
    __metadata("design:type", String)
], CreditNoteInvoiceToApplyResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '$500.00' }),
    __metadata("design:type", String)
], CreditNoteInvoiceToApplyResponseDto.prototype, "formattedDueAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '$0.00' }),
    __metadata("design:type", String)
], CreditNoteInvoiceToApplyResponseDto.prototype, "formattedPaymentAmount", void 0);
//# sourceMappingURL=CreditNoteInvoiceToApplyResponse.dto.js.map