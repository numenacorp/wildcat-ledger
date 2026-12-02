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
exports.RefundCreditNoteResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class RefundCreditNoteSummaryDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], RefundCreditNoteSummaryDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'CN-0001' }),
    __metadata("design:type", String)
], RefundCreditNoteSummaryDto.prototype, "creditNoteNumber", void 0);
class RefundCreditAccountDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 10 }),
    __metadata("design:type", Number)
], RefundCreditAccountDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Cash on Hand' }),
    __metadata("design:type", String)
], RefundCreditAccountDto.prototype, "name", void 0);
class RefundCreditNoteResponseDto {
}
exports.RefundCreditNoteResponseDto = RefundCreditNoteResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100 }),
    __metadata("design:type", Number)
], RefundCreditNoteResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-15' }),
    __metadata("design:type", String)
], RefundCreditNoteResponseDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-15' }),
    __metadata("design:type", String)
], RefundCreditNoteResponseDto.prototype, "formattedDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 250 }),
    __metadata("design:type", Number)
], RefundCreditNoteResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '$250.00' }),
    __metadata("design:type", String)
], RefundCreditNoteResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'REF-001', required: false, nullable: true }),
    __metadata("design:type", String)
], RefundCreditNoteResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Refund issued to customer',
        required: false,
        nullable: true,
    }),
    __metadata("design:type", String)
], RefundCreditNoteResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: RefundCreditAccountDto }),
    __metadata("design:type", RefundCreditAccountDto)
], RefundCreditNoteResponseDto.prototype, "fromAccount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: RefundCreditNoteSummaryDto }),
    __metadata("design:type", RefundCreditNoteSummaryDto)
], RefundCreditNoteResponseDto.prototype, "creditNote", void 0);
//# sourceMappingURL=RefundCreditNoteResponse.dto.js.map