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
exports.CashFlowStatementQueryDto = void 0;
const class_validator_1 = require("class-validator");
const FinancialSheetBranchesQuery_dto_1 = require("../../dtos/FinancialSheetBranchesQuery.dto");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const class_transformer_1 = require("class-transformer");
const parse_boolean_1 = require("../../../../utils/parse-boolean");
const swagger_1 = require("@nestjs/swagger");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
class CashFlowStatementQueryDto extends FinancialSheetBranchesQuery_dto_1.FinancialSheetBranchesQueryDto {
    constructor() {
        super(...arguments);
        this.displayColumnsBy = 'year';
        this.displayColumnsType = 'total';
    }
}
exports.CashFlowStatementQueryDto = CashFlowStatementQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Start date for the cash flow statement period',
        required: false,
        type: Date,
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CashFlowStatementQueryDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'End date for the cash flow statement period',
        required: false,
        type: Date,
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CashFlowStatementQueryDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display columns by time period',
        required: false,
        enum: ['day', 'week', 'month', 'quarter', 'year'],
        default: 'year',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['day', 'week', 'month', 'quarter', 'year']),
    __metadata("design:type", String)
], CashFlowStatementQueryDto.prototype, "displayColumnsBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Type of column display',
        required: false,
        enum: ['total', 'date_periods'],
        default: 'total',
    }),
    (0, class_validator_1.IsEnum)(['total', 'date_periods']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CashFlowStatementQueryDto.prototype, "displayColumnsType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Filter out zero values',
        required: false,
        type: Boolean,
        default: false,
    }),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CashFlowStatementQueryDto.prototype, "noneZero", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Filter out transactions',
        required: false,
        type: Boolean,
        default: false,
    }),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CashFlowStatementQueryDto.prototype, "noneTransactions", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], CashFlowStatementQueryDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Basis for the cash flow statement',
        required: false,
        type: String,
    }),
    (0, class_validator_1.IsEnum)(AccountingBasis_1.AccountingBasis),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CashFlowStatementQueryDto.prototype, "basis", void 0);
//# sourceMappingURL=CashFlowStatementQuery.dto.js.map