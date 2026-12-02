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
exports.TrialBalanceSheetTableResponseDto = exports.TrialBalanceSheetTableDataDto = exports.TrialBalanceSheetTableColumnDto = exports.TrialBalanceSheetTableRowDto = exports.TrialBalanceSheetTableCellDto = exports.TrialBalanceSheetResponseDto = exports.TrialBalanceSheetQueryResponseDto = exports.TrialBalanceSheetMetaDto = exports.TrialBalanceSheetAccountDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
class TrialBalanceSheetAccountDto {
}
exports.TrialBalanceSheetAccountDto = TrialBalanceSheetAccountDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account ID', type: Number }),
    __metadata("design:type", Number)
], TrialBalanceSheetAccountDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account name' }),
    __metadata("design:type", String)
], TrialBalanceSheetAccountDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account code' }),
    __metadata("design:type", String)
], TrialBalanceSheetAccountDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Opening balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], TrialBalanceSheetAccountDto.prototype, "openingBalance", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Closing balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], TrialBalanceSheetAccountDto.prototype, "closingBalance", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Debit total',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], TrialBalanceSheetAccountDto.prototype, "debitTotal", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Credit total',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], TrialBalanceSheetAccountDto.prototype, "creditTotal", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Debit/change',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], TrialBalanceSheetAccountDto.prototype, "debit", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Credit/change',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], TrialBalanceSheetAccountDto.prototype, "credit", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Period balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], TrialBalanceSheetAccountDto.prototype, "periodBalance", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Account normal',
        enum: ['debit', 'credit'],
    }),
    __metadata("design:type", String)
], TrialBalanceSheetAccountDto.prototype, "accountNormal", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Account index', type: Number }),
    __metadata("design:type", Number)
], TrialBalanceSheetAccountDto.prototype, "index", void 0);
class TrialBalanceSheetMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.TrialBalanceSheetMetaDto = TrialBalanceSheetMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted from date' }),
    __metadata("design:type", String)
], TrialBalanceSheetMetaDto.prototype, "formattedFromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted to date' }),
    __metadata("design:type", String)
], TrialBalanceSheetMetaDto.prototype, "formattedToDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], TrialBalanceSheetMetaDto.prototype, "formattedDateRange", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Opening balance at', type: Date }),
    __metadata("design:type", Date)
], TrialBalanceSheetMetaDto.prototype, "openingBalanceAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Closing balance at', type: Date }),
    __metadata("design:type", Date)
], TrialBalanceSheetMetaDto.prototype, "closingBalanceAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted opening balance date' }),
    __metadata("design:type", String)
], TrialBalanceSheetMetaDto.prototype, "formattedOpeningBalanceDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted closing balance date' }),
    __metadata("design:type", String)
], TrialBalanceSheetMetaDto.prototype, "formattedClosingBalanceDate", void 0);
class TrialBalanceSheetQueryResponseDto {
}
exports.TrialBalanceSheetQueryResponseDto = TrialBalanceSheetQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    __metadata("design:type", String)
], TrialBalanceSheetQueryResponseDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date' }),
    __metadata("design:type", String)
], TrialBalanceSheetQueryResponseDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], TrialBalanceSheetQueryResponseDto.prototype, "accountIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude zero balance accounts' }),
    __metadata("design:type", Boolean)
], TrialBalanceSheetQueryResponseDto.prototype, "noneZero", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude accounts with no transactions' }),
    __metadata("design:type", Boolean)
], TrialBalanceSheetQueryResponseDto.prototype, "noneTransactions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Accounting basis', enum: AccountingBasis_1.AccountingBasis }),
    __metadata("design:type", String)
], TrialBalanceSheetQueryResponseDto.prototype, "basis", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column display type',
        enum: ['total', 'date_periods'],
    }),
    __metadata("design:type", String)
], TrialBalanceSheetQueryResponseDto.prototype, "displayColumnsType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column grouping',
        enum: ['day', 'month', 'year', 'quarter'],
    }),
    __metadata("design:type", String)
], TrialBalanceSheetQueryResponseDto.prototype, "displayColumnsBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], TrialBalanceSheetQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Column the accounts are sorted by',
        enum: Object.values(tableColumnKeys_1.TRIAL_BALANCE_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], TrialBalanceSheetQueryResponseDto.prototype, "columnSortBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Sort order of the accounts',
        enum: ['asc', 'desc'],
    }),
    __metadata("design:type", String)
], TrialBalanceSheetQueryResponseDto.prototype, "sortOrder", void 0);
class TrialBalanceSheetResponseDto {
}
exports.TrialBalanceSheetResponseDto = TrialBalanceSheetResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: TrialBalanceSheetQueryResponseDto,
    }),
    __metadata("design:type", TrialBalanceSheetQueryResponseDto)
], TrialBalanceSheetResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Trial balance sheet data',
        type: [TrialBalanceSheetAccountDto],
    }),
    __metadata("design:type", Array)
], TrialBalanceSheetResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: TrialBalanceSheetMetaDto,
    }),
    __metadata("design:type", TrialBalanceSheetMetaDto)
], TrialBalanceSheetResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "TrialBalanceSheetTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "TrialBalanceSheetTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class TrialBalanceSheetTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.TrialBalanceSheetTableColumnDto = TrialBalanceSheetTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.TRIAL_BALANCE_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], TrialBalanceSheetTableColumnDto.prototype, "key", void 0);
class TrialBalanceSheetTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.TrialBalanceSheetTableDataDto = TrialBalanceSheetTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [TrialBalanceSheetTableColumnDto],
    }),
    __metadata("design:type", Array)
], TrialBalanceSheetTableDataDto.prototype, "columns", void 0);
class TrialBalanceSheetTableResponseDto {
}
exports.TrialBalanceSheetTableResponseDto = TrialBalanceSheetTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => TrialBalanceSheetTableDataDto,
    }),
    __metadata("design:type", TrialBalanceSheetTableDataDto)
], TrialBalanceSheetTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: TrialBalanceSheetQueryResponseDto,
    }),
    __metadata("design:type", TrialBalanceSheetQueryResponseDto)
], TrialBalanceSheetTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: TrialBalanceSheetMetaDto,
    }),
    __metadata("design:type", TrialBalanceSheetMetaDto)
], TrialBalanceSheetTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=TrialBalanceSheetResponse.dto.js.map