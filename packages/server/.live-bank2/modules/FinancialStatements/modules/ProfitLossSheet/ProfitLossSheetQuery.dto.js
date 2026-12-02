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
exports.ProfitLossSheetQueryDto = void 0;
const FinancialSheetBranchesQuery_dto_1 = require("../../dtos/FinancialSheetBranchesQuery.dto");
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const Validators_1 = require("../../../../common/decorators/Validators");
const parse_boolean_1 = require("../../../../utils/parse-boolean");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class ProfitLossSheetQueryDto extends FinancialSheetBranchesQuery_dto_1.FinancialSheetBranchesQueryDto {
    constructor() {
        super(...arguments);
        this.displayColumnsBy = 'year';
    }
}
exports.ProfitLossSheetQueryDto = ProfitLossSheetQueryDto;
__decorate([
    (0, class_validator_1.IsEnum)(AccountingBasis_1.AccountingBasis),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ description: 'The basis for the profit and loss sheet' }),
    __metadata("design:type", String)
], ProfitLossSheetQueryDto.prototype, "basis", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ description: 'Start date for the profit and loss sheet' }),
    __metadata("design:type", Object)
], ProfitLossSheetQueryDto.prototype, "fromDate", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ description: 'End date for the profit and loss sheet' }),
    __metadata("design:type", Object)
], ProfitLossSheetQueryDto.prototype, "toDate", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], ProfitLossSheetQueryDto.prototype, "numberFormat", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether to exclude zero values' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryDto.prototype, "noneZero", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether to exclude transactions' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryDto.prototype, "noneTransactions", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Array of account IDs to include' }),
    __metadata("design:type", Array)
], ProfitLossSheetQueryDto.prototype, "accountsIds", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(['total', 'date_periods']),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'Type of columns to display',
        enum: ['total', 'date_periods'],
    }),
    __metadata("design:type", String)
], ProfitLossSheetQueryDto.prototype, "displayColumnsType", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsEnum)(['day', 'week', 'month', 'quarter', 'year']),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'How to display columns',
        enum: ['day', 'week', 'month', 'quarter', 'year'],
    }),
    __metadata("design:type", String)
], ProfitLossSheetQueryDto.prototype, "displayColumnsBy", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether to show percentage column' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryDto.prototype, "percentageColumn", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether to show percentage row' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryDto.prototype, "percentageRow", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether to show income percentage' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryDto.prototype, "percentageIncome", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether to show expense percentage' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryDto.prototype, "percentageExpense", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether to include previous period' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryDto.prototype, "previousPeriod", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to show previous period amount change',
    }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryDto.prototype, "previousPeriodAmountChange", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to show previous period percentage change',
    }),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryDto.prototype, "previousPeriodPercentageChange", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether to include previous year' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryDto.prototype, "previousYear", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to show previous year amount change',
    }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryDto.prototype, "previousYearAmountChange", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to show previous year percentage change',
    }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryDto.prototype, "previousYearPercentageChange", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column to sort the accounts by',
        required: false,
        enum: Object.values(tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS),
    }),
    (0, class_validator_1.IsIn)(Object.values(tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], ProfitLossSheetQueryDto.prototype, "columnSortBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Sort order for the accounts',
        required: false,
        enum: ['asc', 'desc'],
    }),
    (0, class_validator_1.IsIn)(['asc', 'desc']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], ProfitLossSheetQueryDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=ProfitLossSheetQuery.dto.js.map