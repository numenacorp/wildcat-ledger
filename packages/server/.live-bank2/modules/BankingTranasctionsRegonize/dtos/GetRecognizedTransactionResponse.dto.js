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
exports.GetRecognizedTransactionResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class GetRecognizedTransactionResponseDto {
}
exports.GetRecognizedTransactionResponseDto = GetRecognizedTransactionResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the uncategorized transaction',
        example: 123,
    }),
    __metadata("design:type", Number)
], GetRecognizedTransactionResponseDto.prototype, "uncategorizedTransactionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The reference number of the transaction',
        example: 'TRX-2024-001',
    }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The description of the transaction',
        example: 'Payment for invoice #123',
    }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payee of the transaction',
        example: 'John Doe',
    }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "payee", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The amount of the transaction',
        example: 1500.75,
    }),
    __metadata("design:type", Number)
], GetRecognizedTransactionResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted amount of the transaction',
        example: '$1,500.75',
    }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date of the transaction',
        example: '2024-04-01',
    }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted date of the transaction',
        example: 'Apr 1, 2024',
    }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "formattedDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The assigned account ID', example: 10 }),
    __metadata("design:type", Number)
], GetRecognizedTransactionResponseDto.prototype, "assignedAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The assigned account name',
        example: 'Bank Account',
    }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "assignedAccountName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The assigned account code', example: '1001' }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "assignedAccountCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The assigned payee', example: 'Jane Smith' }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "assignedPayee", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The assigned memo', example: 'Office supplies' }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "assignedMemo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The assigned category',
        example: 'Office Expenses',
    }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "assignedCategory", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted assigned category',
        example: 'Other Income',
    }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "assignedCategoryFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The withdrawal amount', example: 500 }),
    __metadata("design:type", Number)
], GetRecognizedTransactionResponseDto.prototype, "withdrawal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The deposit amount', example: 1000 }),
    __metadata("design:type", Number)
], GetRecognizedTransactionResponseDto.prototype, "deposit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether this is a deposit transaction',
        example: true,
    }),
    __metadata("design:type", Boolean)
], GetRecognizedTransactionResponseDto.prototype, "isDepositTransaction", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether this is a withdrawal transaction',
        example: false,
    }),
    __metadata("design:type", Boolean)
], GetRecognizedTransactionResponseDto.prototype, "isWithdrawalTransaction", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted deposit amount',
        example: '$1,000.00',
    }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "formattedDepositAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted withdrawal amount',
        example: '$500.00',
    }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "formattedWithdrawalAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The bank rule ID', example: 'BR-001' }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "bankRuleId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The bank rule name', example: 'Salary Rule' }),
    __metadata("design:type", String)
], GetRecognizedTransactionResponseDto.prototype, "bankRuleName", void 0);
//# sourceMappingURL=GetRecognizedTransactionResponse.dto.js.map