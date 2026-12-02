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
exports.GetAccountTransactionResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class GetAccountTransactionResponseDto {
}
exports.GetAccountTransactionResponseDto = GetAccountTransactionResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The transaction date (ISO string or Date)',
        example: '2024-01-01',
    }),
    __metadata("design:type", Object)
], GetAccountTransactionResponseDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted transaction date',
        example: '01 Jan 2024',
    }),
    __metadata("design:type", String)
], GetAccountTransactionResponseDto.prototype, "formattedDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The transaction type (referenceType from model)',
        example: 'INVOICE',
    }),
    __metadata("design:type", String)
], GetAccountTransactionResponseDto.prototype, "transactionType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The transaction id (referenceId from model)',
        example: 123,
    }),
    __metadata("design:type", Number)
], GetAccountTransactionResponseDto.prototype, "transactionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted transaction type (translated string)',
        example: 'Invoice',
    }),
    __metadata("design:type", String)
], GetAccountTransactionResponseDto.prototype, "transactionTypeFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The credit amount', example: 100 }),
    __metadata("design:type", Number)
], GetAccountTransactionResponseDto.prototype, "credit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The debit amount', example: 50 }),
    __metadata("design:type", Number)
], GetAccountTransactionResponseDto.prototype, "debit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted credit amount (e.g. currency formatted)',
        example: '100.00 USD',
    }),
    __metadata("design:type", String)
], GetAccountTransactionResponseDto.prototype, "formattedCredit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted debit amount (e.g. currency formatted)',
        example: '50.00 USD',
    }),
    __metadata("design:type", String)
], GetAccountTransactionResponseDto.prototype, "formattedDebit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The foreign currency credit (credit * exchangeRate)',
        example: 120,
    }),
    __metadata("design:type", Number)
], GetAccountTransactionResponseDto.prototype, "fcCredit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The foreign currency debit (debit * exchangeRate)',
        example: 60,
    }),
    __metadata("design:type", Number)
], GetAccountTransactionResponseDto.prototype, "fcDebit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted foreign currency credit',
        example: '120.00 EUR',
    }),
    __metadata("design:type", String)
], GetAccountTransactionResponseDto.prototype, "formattedFcCredit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted foreign currency debit',
        example: '60.00 EUR',
    }),
    __metadata("design:type", String)
], GetAccountTransactionResponseDto.prototype, "formattedFcDebit", void 0);
//# sourceMappingURL=GetAccountTransactionResponse.dto.js.map