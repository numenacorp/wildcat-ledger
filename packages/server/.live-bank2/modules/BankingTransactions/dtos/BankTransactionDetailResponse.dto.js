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
exports.BankTransactionDetailResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const AccountResponse_dto_1 = require("../../Accounts/dtos/AccountResponse.dto");
class BankTransactionDetailContactDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], BankTransactionDetailContactDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'John Doe' }),
    __metadata("design:type", String)
], BankTransactionDetailContactDto.prototype, "displayName", void 0);
class BankTransactionDetailEntryDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], BankTransactionDetailEntryDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100 }),
    __metadata("design:type", Number)
], BankTransactionDetailEntryDto.prototype, "credit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 0 }),
    __metadata("design:type", Number)
], BankTransactionDetailEntryDto.prototype, "debit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => AccountResponse_dto_1.AccountResponseDto }),
    __metadata("design:type", AccountResponse_dto_1.AccountResponseDto)
], BankTransactionDetailEntryDto.prototype, "account", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: BankTransactionDetailContactDto,
        required: false,
        nullable: true,
    }),
    __metadata("design:type", BankTransactionDetailContactDto)
], BankTransactionDetailEntryDto.prototype, "contact", void 0);
class BankTransactionDetailResponseDto {
}
exports.BankTransactionDetailResponseDto = BankTransactionDetailResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], BankTransactionDetailResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'deposit' }),
    __metadata("design:type", String)
], BankTransactionDetailResponseDto.prototype, "transactionType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Deposit' }),
    __metadata("design:type", String)
], BankTransactionDetailResponseDto.prototype, "transactionTypeFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1000 }),
    __metadata("design:type", Number)
], BankTransactionDetailResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '$1,000.00' }),
    __metadata("design:type", String)
], BankTransactionDetailResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'USD' }),
    __metadata("design:type", String)
], BankTransactionDetailResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], BankTransactionDetailResponseDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-15' }),
    __metadata("design:type", Date)
], BankTransactionDetailResponseDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-15' }),
    __metadata("design:type", String)
], BankTransactionDetailResponseDto.prototype, "formattedDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-15T00:00:00Z' }),
    __metadata("design:type", Date)
], BankTransactionDetailResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-15' }),
    __metadata("design:type", String)
], BankTransactionDetailResponseDto.prototype, "formattedCreatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'TRX-2024-001' }),
    __metadata("design:type", String)
], BankTransactionDetailResponseDto.prototype, "transactionNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'REF-001', required: false, nullable: true }),
    __metadata("design:type", String)
], BankTransactionDetailResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Transaction statement',
        required: false,
        nullable: true,
    }),
    __metadata("design:type", String)
], BankTransactionDetailResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 12, required: false, nullable: true }),
    __metadata("design:type", Number)
], BankTransactionDetailResponseDto.prototype, "uncategorizedTransactionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 5 }),
    __metadata("design:type", Number)
], BankTransactionDetailResponseDto.prototype, "cashflowAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 6 }),
    __metadata("design:type", Number)
], BankTransactionDetailResponseDto.prototype, "creditAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, required: false, nullable: true }),
    __metadata("design:type", Number)
], BankTransactionDetailResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [BankTransactionDetailEntryDto] }),
    __metadata("design:type", Array)
], BankTransactionDetailResponseDto.prototype, "transactions", void 0);
//# sourceMappingURL=BankTransactionDetailResponse.dto.js.map