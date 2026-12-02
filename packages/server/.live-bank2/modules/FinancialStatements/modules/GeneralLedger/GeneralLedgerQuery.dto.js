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
exports.GeneralLedgerQueryDto = void 0;
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialSheetBranchesQuery_dto_1 = require("../../dtos/FinancialSheetBranchesQuery.dto");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const parse_boolean_1 = require("../../../../utils/parse-boolean");
const swagger_1 = require("@nestjs/swagger");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
class GeneralLedgerQueryDto extends FinancialSheetBranchesQuery_dto_1.FinancialSheetBranchesQueryDto {
}
exports.GeneralLedgerQueryDto = GeneralLedgerQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Start date for the general ledger report',
        example: '2024-01-01',
        required: false,
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], GeneralLedgerQueryDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'End date for the general ledger report',
        example: '2024-12-31',
        required: false,
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], GeneralLedgerQueryDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Accounting basis for the report (e.g., cash, accrual)',
        example: 'accrual',
        required: false,
    }),
    (0, class_validator_1.IsEnum)(AccountingBasis_1.AccountingBasis),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], GeneralLedgerQueryDto.prototype, "basis", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NumberFormatQuery_dto_1.NumberFormatQueryDto),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], GeneralLedgerQueryDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to exclude transactions from the report',
        example: false,
        required: false,
        default: false,
    }),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], GeneralLedgerQueryDto.prototype, "noneTransactions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Array of account IDs to filter the report',
        example: [1, 2, 3],
        required: false,
        type: [Number],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], GeneralLedgerQueryDto.prototype, "accountsIds", void 0);
//# sourceMappingURL=GeneralLedgerQuery.dto.js.map