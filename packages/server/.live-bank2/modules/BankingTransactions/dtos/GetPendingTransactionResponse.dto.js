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
exports.GetPendingTransactionResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class GetPendingTransactionResponseDto {
}
exports.GetPendingTransactionResponseDto = GetPendingTransactionResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction amount' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], GetPendingTransactionResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction date' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Object)
], GetPendingTransactionResponseDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Bank account ID' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], GetPendingTransactionResponseDto.prototype, "accountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction reference number', required: false }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetPendingTransactionResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Payee', required: false }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetPendingTransactionResponseDto.prototype, "payee", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction description', required: false }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetPendingTransactionResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Plaid transaction ID', required: false }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetPendingTransactionResponseDto.prototype, "plaidTransactionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Recognized transaction ID', required: false }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], GetPendingTransactionResponseDto.prototype, "recognizedTransactionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is transaction pending?' }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], GetPendingTransactionResponseDto.prototype, "pending", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction currency code' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetPendingTransactionResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Withdrawal amount' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], GetPendingTransactionResponseDto.prototype, "withdrawal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Deposit amount' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], GetPendingTransactionResponseDto.prototype, "deposit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is deposit transaction?' }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], GetPendingTransactionResponseDto.prototype, "isDepositTransaction", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Is withdrawal transaction?' }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], GetPendingTransactionResponseDto.prototype, "isWithdrawalTransaction", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted amount' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetPendingTransactionResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetPendingTransactionResponseDto.prototype, "formattedDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted deposit amount' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetPendingTransactionResponseDto.prototype, "formattedDepositAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted withdrawal amount' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], GetPendingTransactionResponseDto.prototype, "formattedWithdrawalAmount", void 0);
//# sourceMappingURL=GetPendingTransactionResponse.dto.js.map