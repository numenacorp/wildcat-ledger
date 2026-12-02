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
exports.BalanceSheetQueryDto = void 0;
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const parse_boolean_1 = require("../../../../utils/parse-boolean");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const FinancialSheetBranchesQuery_dto_1 = require("../../dtos/FinancialSheetBranchesQuery.dto");
const swagger_1 = require("@nestjs/swagger");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class BalanceSheetQueryDto extends FinancialSheetBranchesQuery_dto_1.FinancialSheetBranchesQueryDto {
    constructor() {
        super(...arguments);
        this.displayColumnsType = 'total';
        this.displayColumnsBy = 'year';
    }
}
exports.BalanceSheetQueryDto = BalanceSheetQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: ['total', 'date_periods'],
        default: 'total',
        description: 'Type of columns to display in the balance sheet',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['total', 'date_periods']),
    __metadata("design:type", String)
], BalanceSheetQueryDto.prototype, "displayColumnsType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: ['day', 'week', 'month', 'quarter', 'year'],
        default: 'year',
        description: 'Time period for column display',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['day', 'week', 'month', 'quarter', 'year']),
    __metadata("design:type", String)
], BalanceSheetQueryDto.prototype, "displayColumnsBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Start date for the balance sheet period',
        required: false,
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], BalanceSheetQueryDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'End date for the balance sheet period',
        required: false,
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], BalanceSheetQueryDto.prototype, "toDate", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], BalanceSheetQueryDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to include accounts with no transactions',
        default: false,
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], BalanceSheetQueryDto.prototype, "noneTransactions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to exclude zero balance accounts',
        default: false,
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], BalanceSheetQueryDto.prototype, "noneZero", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: AccountingBasis_1.AccountingBasis,
        description: 'Accounting basis for the balance sheet',
        required: false,
    }),
    (0, class_validator_1.IsEnum)(AccountingBasis_1.AccountingBasis),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], BalanceSheetQueryDto.prototype, "basis", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Array of account IDs to include in the balance sheet',
        type: [Number],
    }),
    __metadata("design:type", Array)
], BalanceSheetQueryDto.prototype, "accountIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to show percentage of column total',
        default: false,
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], BalanceSheetQueryDto.prototype, "percentageOfColumn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to show percentage of row total',
        default: false,
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], BalanceSheetQueryDto.prototype, "percentageOfRow", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to include previous period data',
        default: false,
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    __metadata("design:type", Boolean)
], BalanceSheetQueryDto.prototype, "previousPeriod", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to show amount change from previous period',
        default: false,
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], BalanceSheetQueryDto.prototype, "previousPeriodAmountChange", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to show percentage change from previous period',
        default: false,
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], BalanceSheetQueryDto.prototype, "previousPeriodPercentageChange", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to include previous year data',
        default: false,
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], BalanceSheetQueryDto.prototype, "previousYear", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to show amount change from previous year',
        default: false,
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], BalanceSheetQueryDto.prototype, "previousYearAmountChange", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to show percentage change from previous year',
        default: false,
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], BalanceSheetQueryDto.prototype, "previousYearPercentageChange", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column to sort the accounts by',
        required: false,
        enum: Object.values(tableColumnKeys_1.BALANCE_SHEET_COLUMN_KEYS),
    }),
    (0, class_validator_1.IsIn)(Object.values(tableColumnKeys_1.BALANCE_SHEET_COLUMN_KEYS)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], BalanceSheetQueryDto.prototype, "columnSortBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Sort order for the accounts',
        required: false,
        enum: ['asc', 'desc'],
    }),
    (0, class_validator_1.IsIn)(['asc', 'desc']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], BalanceSheetQueryDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=BalanceSheet.dto.js.map