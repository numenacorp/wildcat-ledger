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
exports.ARAgingSummaryQueryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const FinancialSheetBranchesQuery_dto_1 = require("../../dtos/FinancialSheetBranchesQuery.dto");
const Validators_1 = require("../../../../common/decorators/Validators");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const parse_boolean_1 = require("../../../../utils/parse-boolean");
class ARAgingSummaryQueryDto extends FinancialSheetBranchesQuery_dto_1.FinancialSheetBranchesQueryDto {
}
exports.ARAgingSummaryQueryDto = ARAgingSummaryQueryDto;
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'The date as of which the A/R aging summary is calculated',
        example: '2024-06-01',
    }),
    __metadata("design:type", Object)
], ARAgingSummaryQueryDto.prototype, "asDate", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Number of days before the aging period starts',
        example: 30,
    }),
    __metadata("design:type", Number)
], ARAgingSummaryQueryDto.prototype, "agingDaysBefore", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Number of aging periods to calculate',
        example: 4,
    }),
    __metadata("design:type", Number)
], ARAgingSummaryQueryDto.prototype, "agingPeriods", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NumberFormatQuery_dto_1.NumberFormatQueryDto),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], ARAgingSummaryQueryDto.prototype, "numberFormat", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to exclude zero values',
        example: false,
    }),
    __metadata("design:type", Boolean)
], ARAgingSummaryQueryDto.prototype, "noneZero", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Array of customer IDs to include',
        example: [1, 2, 3],
    }),
    __metadata("design:type", Array)
], ARAgingSummaryQueryDto.prototype, "customersIds", void 0);
//# sourceMappingURL=ARAgingSummaryQuery.dto.js.map