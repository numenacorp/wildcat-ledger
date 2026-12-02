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
exports.JournalSheetQueryDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const FinancialSheetBranchesQuery_dto_1 = require("../../dtos/FinancialSheetBranchesQuery.dto");
const swagger_1 = require("@nestjs/swagger");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
class JournalSheetQueryDto extends FinancialSheetBranchesQuery_dto_1.FinancialSheetBranchesQueryDto {
}
exports.JournalSheetQueryDto = JournalSheetQueryDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Accounting basis for the report',
        enum: AccountingBasis_1.AccountingBasis,
        example: 'accrual',
    }),
    (0, class_validator_1.IsEnum)(AccountingBasis_1.AccountingBasis),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], JournalSheetQueryDto.prototype, "basis", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Start date for the journal sheet',
        example: '2024-01-01',
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], JournalSheetQueryDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'End date for the journal sheet',
        example: '2024-01-31',
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], JournalSheetQueryDto.prototype, "toDate", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], JournalSheetQueryDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Type of transaction to filter',
        example: 'payment',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], JournalSheetQueryDto.prototype, "transactionType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ID of the transaction to filter',
        example: 'TXN-12345',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], JournalSheetQueryDto.prototype, "transactionId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Array of account IDs to filter',
        example: [1, 2, 3],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], JournalSheetQueryDto.prototype, "accountsIds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Start range for filtering',
        example: 100,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], JournalSheetQueryDto.prototype, "fromRange", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'End range for filtering',
        example: 200,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], JournalSheetQueryDto.prototype, "toRange", void 0);
//# sourceMappingURL=JournalSheetQuery.dto.js.map