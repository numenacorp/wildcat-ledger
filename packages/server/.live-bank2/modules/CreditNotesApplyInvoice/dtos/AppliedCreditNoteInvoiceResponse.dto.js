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
exports.AppliedCreditNoteInvoiceResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class AppliedCreditNoteInvoiceResponseDto {
}
exports.AppliedCreditNoteInvoiceResponseDto = AppliedCreditNoteInvoiceResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], AppliedCreditNoteInvoiceResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 200 }),
    __metadata("design:type", Number)
], AppliedCreditNoteInvoiceResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '$200.00' }),
    __metadata("design:type", String)
], AppliedCreditNoteInvoiceResponseDto.prototype, "formttedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'CN-0001' }),
    __metadata("design:type", String)
], AppliedCreditNoteInvoiceResponseDto.prototype, "creditNoteNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-10' }),
    __metadata("design:type", String)
], AppliedCreditNoteInvoiceResponseDto.prototype, "creditNoteDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-10' }),
    __metadata("design:type", String)
], AppliedCreditNoteInvoiceResponseDto.prototype, "formattedCreditNoteDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'INV-0001' }),
    __metadata("design:type", String)
], AppliedCreditNoteInvoiceResponseDto.prototype, "invoiceNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'REF-001', required: false, nullable: true }),
    __metadata("design:type", String)
], AppliedCreditNoteInvoiceResponseDto.prototype, "invoiceReferenceNo", void 0);
//# sourceMappingURL=AppliedCreditNoteInvoiceResponse.dto.js.map