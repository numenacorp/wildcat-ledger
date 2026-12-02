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
exports.GetAutofillCategorizeTransactionResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class GetAutofillCategorizeTransactionResponseDto {
}
exports.GetAutofillCategorizeTransactionResponseDto = GetAutofillCategorizeTransactionResponseDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Assigned credit/debit account ID from recognition',
        example: 10,
    }),
    __metadata("design:type", Number)
], GetAutofillCategorizeTransactionResponseDto.prototype, "creditAccountId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Bank account ID (debit)',
        example: 5,
    }),
    __metadata("design:type", Number)
], GetAutofillCategorizeTransactionResponseDto.prototype, "debitAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total amount of uncategorized transactions',
        example: -150.5,
    }),
    __metadata("design:type", Number)
], GetAutofillCategorizeTransactionResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted amount', example: '$150.50' }),
    __metadata("design:type", String)
], GetAutofillCategorizeTransactionResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction date', example: '2024-01-15' }),
    __metadata("design:type", String)
], GetAutofillCategorizeTransactionResponseDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date', example: 'Jan 15, 2024' }),
    __metadata("design:type", String)
], GetAutofillCategorizeTransactionResponseDto.prototype, "formattedDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the transaction is recognized by a rule',
        example: true,
    }),
    __metadata("design:type", Boolean)
], GetAutofillCategorizeTransactionResponseDto.prototype, "isRecognized", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Bank rule ID that recognized the transaction',
        example: 1,
    }),
    __metadata("design:type", Number)
], GetAutofillCategorizeTransactionResponseDto.prototype, "recognizedByRuleId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Bank rule name that recognized the transaction',
        example: 'Salary Rule',
    }),
    __metadata("design:type", String)
], GetAutofillCategorizeTransactionResponseDto.prototype, "recognizedByRuleName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Reference number', example: 'REF-001' }),
    __metadata("design:type", String)
], GetAutofillCategorizeTransactionResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Transaction type (category)',
        example: 'other_expense',
    }),
    __metadata("design:type", String)
], GetAutofillCategorizeTransactionResponseDto.prototype, "transactionType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether this is a deposit transaction',
        example: false,
    }),
    __metadata("design:type", Boolean)
], GetAutofillCategorizeTransactionResponseDto.prototype, "isDepositTransaction", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether this is a withdrawal transaction',
        example: true,
    }),
    __metadata("design:type", Boolean)
], GetAutofillCategorizeTransactionResponseDto.prototype, "isWithdrawalTransaction", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Assigned payee from recognition' }),
    __metadata("design:type", String)
], GetAutofillCategorizeTransactionResponseDto.prototype, "payee", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Assigned memo from recognition' }),
    __metadata("design:type", String)
], GetAutofillCategorizeTransactionResponseDto.prototype, "memo", void 0);
//# sourceMappingURL=GetAutofillCategorizeTransactionResponse.dto.js.map