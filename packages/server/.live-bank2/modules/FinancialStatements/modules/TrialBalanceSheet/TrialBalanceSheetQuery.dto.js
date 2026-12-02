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
exports.TrialBalanceSheetQueryDto = void 0;
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialSheetBranchesQuery_dto_1 = require("../../dtos/FinancialSheetBranchesQuery.dto");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const parse_boolean_1 = require("../../../../utils/parse-boolean");
const swagger_1 = require("@nestjs/swagger");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class TrialBalanceSheetQueryDto extends FinancialSheetBranchesQuery_dto_1.FinancialSheetBranchesQueryDto {
}
exports.TrialBalanceSheetQueryDto = TrialBalanceSheetQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Start date for the trial balance sheet',
        required: false,
        type: Date,
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Date)
], TrialBalanceSheetQueryDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'End date for the trial balance sheet',
        required: false,
        type: Date,
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Date)
], TrialBalanceSheetQueryDto.prototype, "toDate", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], TrialBalanceSheetQueryDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Accounting basis for the report',
        required: false,
        enum: AccountingBasis_1.AccountingBasis,
    }),
    (0, class_validator_1.IsEnum)(AccountingBasis_1.AccountingBasis),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], TrialBalanceSheetQueryDto.prototype, "basis", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Filter out zero balance accounts',
        required: false,
        type: Boolean,
        default: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], TrialBalanceSheetQueryDto.prototype, "noneZero", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Filter out accounts with no transactions',
        required: false,
        type: Boolean,
        default: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], TrialBalanceSheetQueryDto.prototype, "noneTransactions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Show only active accounts',
        required: false,
        type: Boolean,
        default: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], TrialBalanceSheetQueryDto.prototype, "onlyActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Filter by specific account IDs',
        required: false,
        type: [Number],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], TrialBalanceSheetQueryDto.prototype, "accountIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column to sort the accounts by',
        required: false,
        enum: Object.values(tableColumnKeys_1.TRIAL_BALANCE_COLUMN_KEYS),
    }),
    (0, class_validator_1.IsIn)(Object.values(tableColumnKeys_1.TRIAL_BALANCE_COLUMN_KEYS)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], TrialBalanceSheetQueryDto.prototype, "columnSortBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Sort order for the accounts',
        required: false,
        enum: ['asc', 'desc'],
    }),
    (0, class_validator_1.IsIn)(['asc', 'desc']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], TrialBalanceSheetQueryDto.prototype, "sortOrder", void 0);
//# sourceMappingURL=TrialBalanceSheetQuery.dto.js.map