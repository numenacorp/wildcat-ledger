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
exports.CreateBankTransactionDto = void 0;
const Validators_1 = require("../../../common/decorators/Validators");
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class CreateBankTransactionDto {
    constructor() {
        this.exchangeRate = 1;
        this.publish = true;
    }
}
exports.CreateBankTransactionDto = CreateBankTransactionDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date of the bank transaction',
        type: Date,
        example: '2023-01-01',
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Date)
], CreateBankTransactionDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional transaction number or reference',
        type: String,
        example: 'TRX-001',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateBankTransactionDto.prototype, "transactionNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional external reference number',
        type: String,
        example: 'REF-001',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateBankTransactionDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Type of bank transaction (e.g., deposit, withdrawal)',
        type: String,
        example: 'deposit',
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateBankTransactionDto.prototype, "transactionType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Description of the bank transaction',
        type: String,
        example: 'Monthly rent payment',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateBankTransactionDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Transaction amount',
        type: Number,
        example: 1000.5,
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateBankTransactionDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Exchange rate for currency conversion',
        type: Number,
        default: 1,
        example: 1.15,
    }),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateBankTransactionDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Currency code for the transaction',
        type: String,
        example: 'USD',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateBankTransactionDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID of the credit account associated with this transaction',
        type: Number,
        example: 1001,
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateBankTransactionDto.prototype, "creditAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID of the cashflow account associated with this transaction',
        type: Number,
        example: 2001,
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateBankTransactionDto.prototype, "cashflowAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the transaction should be published',
        type: Boolean,
        default: true,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateBankTransactionDto.prototype, "publish", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ID of the branch where the transaction occurred',
        type: Number,
        example: 101,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateBankTransactionDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Plaid transaction ID if imported from Plaid',
        type: String,
        example: 'plaid_trx_12345',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateBankTransactionDto.prototype, "plaidTransactionId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Plaid account ID if imported from Plaid',
        type: String,
        example: 'plaid_acc_67890',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateBankTransactionDto.prototype, "plaidAccountId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ID of the uncategorized transaction if this is categorizing an existing transaction',
        type: Number,
        example: 5001,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateBankTransactionDto.prototype, "uncategorizedTransactionId", void 0);
//# sourceMappingURL=CreateBankTransaction.dto.js.map