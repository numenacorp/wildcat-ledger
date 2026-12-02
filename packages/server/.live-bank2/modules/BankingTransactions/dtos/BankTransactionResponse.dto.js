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
exports.BankTransactionResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class BankTransactionResponseDto {
}
exports.BankTransactionResponseDto = BankTransactionResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The withdrawal amount',
        example: 1000.5,
        type: Number,
    }),
    __metadata("design:type", Number)
], BankTransactionResponseDto.prototype, "withdrawal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The deposit amount',
        example: 2000.75,
        type: Number,
    }),
    __metadata("design:type", Number)
], BankTransactionResponseDto.prototype, "deposit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The running balance after the transaction',
        example: 3000.25,
        type: Number,
    }),
    __metadata("design:type", Number)
], BankTransactionResponseDto.prototype, "runningBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted withdrawal amount with currency symbol',
        example: '$1,000.50',
        type: String,
    }),
    __metadata("design:type", String)
], BankTransactionResponseDto.prototype, "formattedWithdrawal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted deposit amount with currency symbol',
        example: '$2,000.75',
        type: String,
    }),
    __metadata("design:type", String)
], BankTransactionResponseDto.prototype, "formattedDeposit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted running balance with currency symbol',
        example: '$3,000.25',
        type: String,
    }),
    __metadata("design:type", String)
], BankTransactionResponseDto.prototype, "formattedRunningBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique transaction number',
        example: 'TRX-2024-001',
        type: String,
    }),
    __metadata("design:type", String)
], BankTransactionResponseDto.prototype, "transactionNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Reference number for the transaction',
        example: 'REF-2024-001',
        type: String,
    }),
    __metadata("design:type", String)
], BankTransactionResponseDto.prototype, "referenceNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID of the reference entity',
        example: 12345,
        type: Number,
    }),
    __metadata("design:type", Number)
], BankTransactionResponseDto.prototype, "referenceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Type of the reference entity',
        example: 'INVOICE',
        type: String,
    }),
    __metadata("design:type", String)
], BankTransactionResponseDto.prototype, "referenceType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted transaction type',
        example: 'Bank Transfer',
        type: String,
    }),
    __metadata("design:type", String)
], BankTransactionResponseDto.prototype, "formattedTransactionType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Current balance',
        example: 5000.0,
        type: Number,
    }),
    __metadata("design:type", Number)
], BankTransactionResponseDto.prototype, "balance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted balance with currency symbol',
        example: '$5,000.00',
        type: String,
    }),
    __metadata("design:type", String)
], BankTransactionResponseDto.prototype, "formattedBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Transaction date',
        example: '2024-03-20',
        type: Date,
    }),
    __metadata("design:type", Date)
], BankTransactionResponseDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted transaction date',
        example: 'March 20, 2024',
        type: String,
    }),
    __metadata("design:type", String)
], BankTransactionResponseDto.prototype, "formattedDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Transaction status',
        example: 'COMPLETED',
        type: String,
    }),
    __metadata("design:type", String)
], BankTransactionResponseDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted transaction status',
        example: 'Completed',
        type: String,
    }),
    __metadata("design:type", String)
], BankTransactionResponseDto.prototype, "formattedStatus", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID of the uncategorized transaction',
        example: 67890,
        type: Number,
    }),
    __metadata("design:type", Number)
], BankTransactionResponseDto.prototype, "uncategorizedTransactionId", void 0);
//# sourceMappingURL=BankTransactionResponse.dto.js.map