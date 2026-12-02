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
exports.GetExcludedBankTransactionResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
let GetExcludedBankTransactionResponseDto = class GetExcludedBankTransactionResponseDto {
};
exports.GetExcludedBankTransactionResponseDto = GetExcludedBankTransactionResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Transaction amount (positive for deposit, negative for withdrawal)',
    }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], GetExcludedBankTransactionResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction date (ISO string or Date)' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Object)
], GetExcludedBankTransactionResponseDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID of the associated bank account' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], GetExcludedBankTransactionResponseDto.prototype, "accountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Reference number for the transaction',
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetExcludedBankTransactionResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Payee name', required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetExcludedBankTransactionResponseDto.prototype, "payee", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction description', required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetExcludedBankTransactionResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Plaid transaction ID', required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetExcludedBankTransactionResponseDto.prototype, "plaidTransactionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the transaction is pending',
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], GetExcludedBankTransactionResponseDto.prototype, "pending", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID of the recognized transaction, if any',
        required: false,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], GetExcludedBankTransactionResponseDto.prototype, "recognizedTransactionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Categorization reference type',
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetExcludedBankTransactionResponseDto.prototype, "categorizeRefType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Categorization reference ID', required: false }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], GetExcludedBankTransactionResponseDto.prototype, "categorizeRefId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted amount (localized string)',
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetExcludedBankTransactionResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted transaction date', required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetExcludedBankTransactionResponseDto.prototype, "formattedDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted deposit amount', required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetExcludedBankTransactionResponseDto.prototype, "formattedDepositAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted withdrawal amount', required: false }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetExcludedBankTransactionResponseDto.prototype, "formattedWithdrawalAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Withdrawal amount', required: false }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], GetExcludedBankTransactionResponseDto.prototype, "withdrawal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Deposit amount', required: false }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], GetExcludedBankTransactionResponseDto.prototype, "deposit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'True if deposit transaction', required: false }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], GetExcludedBankTransactionResponseDto.prototype, "isDepositTransaction", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'True if withdrawal transaction',
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], GetExcludedBankTransactionResponseDto.prototype, "isWithdrawalTransaction", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'True if transaction is recognized',
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], GetExcludedBankTransactionResponseDto.prototype, "isRecognized", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'True if transaction is excluded',
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], GetExcludedBankTransactionResponseDto.prototype, "isExcluded", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'True if transaction is pending',
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], GetExcludedBankTransactionResponseDto.prototype, "isPending", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Assigned account ID from recognized transaction',
        required: false,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], GetExcludedBankTransactionResponseDto.prototype, "assignedAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Assigned account name from recognized transaction',
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetExcludedBankTransactionResponseDto.prototype, "assignedAccountName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Assigned account code from recognized transaction',
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetExcludedBankTransactionResponseDto.prototype, "assignedAccountCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Assigned payee from recognized transaction',
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetExcludedBankTransactionResponseDto.prototype, "assignedPayee", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Assigned memo from recognized transaction',
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetExcludedBankTransactionResponseDto.prototype, "assignedMemo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Assigned category from recognized transaction',
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetExcludedBankTransactionResponseDto.prototype, "assignedCategory", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Assigned formatted category from recognized transaction',
        required: false,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GetExcludedBankTransactionResponseDto.prototype, "assignedCategoryFormatted", void 0);
exports.GetExcludedBankTransactionResponseDto = GetExcludedBankTransactionResponseDto = __decorate([
    (0, swagger_1.ApiExtraModels)()
], GetExcludedBankTransactionResponseDto);
//# sourceMappingURL=GetExcludedBankTransactionResponse.dto.js.map