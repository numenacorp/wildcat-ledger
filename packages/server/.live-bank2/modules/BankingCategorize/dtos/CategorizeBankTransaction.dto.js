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
exports.CategorizeBankTransactionRouteDto = exports.CategorizeBankTransactionDto = void 0;
const Validators_1 = require("../../../common/decorators/Validators");
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class CategorizeBankTransactionDto {
    constructor() {
        this.exchangeRate = 1;
    }
}
exports.CategorizeBankTransactionDto = CategorizeBankTransactionDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date of the bank transaction',
        type: Date,
        example: '2023-01-01',
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Date)
], CategorizeBankTransactionDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ID of the credit account associated with this transaction',
        type: Number,
        example: 1001,
    }),
    (0, class_validator_1.IsInt)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], CategorizeBankTransactionDto.prototype, "creditAccountId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional external reference number',
        type: String,
        example: 'REF-001',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CategorizeBankTransactionDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional transaction number or reference',
        type: String,
        example: 'TRX-001',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CategorizeBankTransactionDto.prototype, "transactionNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Type of bank transaction (e.g., deposit, withdrawal)',
        type: String,
        example: 'deposit',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CategorizeBankTransactionDto.prototype, "transactionType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Exchange rate for currency conversion',
        type: Number,
        default: 1,
        example: 1.15,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CategorizeBankTransactionDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Currency code for the transaction',
        type: String,
        example: 'USD',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CategorizeBankTransactionDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Description of the bank transaction',
        type: String,
        example: 'Monthly rent payment',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CategorizeBankTransactionDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ID of the branch where the transaction occurred',
        type: Number,
        example: 101,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CategorizeBankTransactionDto.prototype, "branchId", void 0);
class CategorizeBankTransactionRouteDto extends CategorizeBankTransactionDto {
}
exports.CategorizeBankTransactionRouteDto = CategorizeBankTransactionRouteDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Array of uncategorized transaction IDs to be categorized',
        type: [Number],
        example: [1001, 1002, 1003],
    }),
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], CategorizeBankTransactionRouteDto.prototype, "uncategorizedTransactionIds", void 0);
//# sourceMappingURL=CategorizeBankTransaction.dto.js.map