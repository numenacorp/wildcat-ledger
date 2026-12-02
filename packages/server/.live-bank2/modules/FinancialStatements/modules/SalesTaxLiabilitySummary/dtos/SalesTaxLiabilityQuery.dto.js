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
exports.SalesTaxLiabilitySummaryQueryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const NumberFormatQuery_dto_1 = require("../../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const AccountingBasis_1 = require("../../../../../common/types/AccountingBasis");
class SalesTaxLiabilitySummaryQueryDto {
}
exports.SalesTaxLiabilitySummaryQueryDto = SalesTaxLiabilitySummaryQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Start date for the sales tax liability summary',
        example: '2024-01-01',
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Date)
], SalesTaxLiabilitySummaryQueryDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'End date for the sales tax liability summary',
        example: '2024-01-31',
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Date)
], SalesTaxLiabilitySummaryQueryDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Accounting basis for the summary',
        enum: AccountingBasis_1.AccountingBasis,
        example: 'accrual',
    }),
    (0, class_validator_1.IsEnum)(AccountingBasis_1.AccountingBasis),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], SalesTaxLiabilitySummaryQueryDto.prototype, "basis", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], SalesTaxLiabilitySummaryQueryDto.prototype, "numberFormat", void 0);
//# sourceMappingURL=SalesTaxLiabilityQuery.dto.js.map