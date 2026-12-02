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
exports.BalanceSheetTableResponseDto = exports.BalanceSheetTableDataDto = exports.BalanceSheetTableColumnDto = exports.BalanceSheetTableRowDto = exports.BalanceSheetTableCellDto = exports.BalanceSheetResponseDto = exports.BalanceSheetQueryResponseDto = exports.BalanceSheetMetaDto = exports.BalanceSheetDataNodeDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class BalanceSheetDataNodeDto {
}
exports.BalanceSheetDataNodeDto = BalanceSheetDataNodeDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Node identifier (string for aggregates, number for accounts)',
    }),
    __metadata("design:type", Object)
], BalanceSheetDataNodeDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account or category name' }),
    __metadata("design:type", String)
], BalanceSheetDataNodeDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Type of node',
        enum: ['AGGREGATE', 'ACCOUNTS', 'ACCOUNT', 'NET_INCOME'],
    }),
    __metadata("design:type", String)
], BalanceSheetDataNodeDto.prototype, "nodeType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Node type alias' }),
    __metadata("design:type", String)
], BalanceSheetDataNodeDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total amount information',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], BalanceSheetDataNodeDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Horizontal totals for date periods',
        type: [FinancialReportResponse_dto_1.FinancialReportTotalDto],
    }),
    __metadata("design:type", Array)
], BalanceSheetDataNodeDto.prototype, "horizontalTotals", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Percentage of row',
        type: FinancialReportResponse_dto_1.FinancialReportPercentageDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportPercentageDto)
], BalanceSheetDataNodeDto.prototype, "percentageRow", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Percentage of column',
        type: FinancialReportResponse_dto_1.FinancialReportPercentageDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportPercentageDto)
], BalanceSheetDataNodeDto.prototype, "percentageColumn", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Previous period total',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], BalanceSheetDataNodeDto.prototype, "previousPeriod", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Previous period change',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], BalanceSheetDataNodeDto.prototype, "previousPeriodChange", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Previous period percentage',
        type: FinancialReportResponse_dto_1.FinancialReportPercentageDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportPercentageDto)
], BalanceSheetDataNodeDto.prototype, "previousPeriodPercentage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Previous year total',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], BalanceSheetDataNodeDto.prototype, "previousYear", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Previous year change',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], BalanceSheetDataNodeDto.prototype, "previousYearChange", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Previous year percentage',
        type: FinancialReportResponse_dto_1.FinancialReportPercentageDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportPercentageDto)
], BalanceSheetDataNodeDto.prototype, "previousYearPercentage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Account code' }),
    __metadata("design:type", String)
], BalanceSheetDataNodeDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Display index', type: Number }),
    __metadata("design:type", Number)
], BalanceSheetDataNodeDto.prototype, "index", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Parent account ID', type: Number }),
    __metadata("design:type", Number)
], BalanceSheetDataNodeDto.prototype, "parentAccountId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Child nodes',
        type: () => [BalanceSheetDataNodeDto],
    }),
    __metadata("design:type", Array)
], BalanceSheetDataNodeDto.prototype, "children", void 0);
class BalanceSheetMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.BalanceSheetMetaDto = BalanceSheetMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted as-of date' }),
    __metadata("design:type", String)
], BalanceSheetMetaDto.prototype, "formattedAsDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], BalanceSheetMetaDto.prototype, "formattedDateRange", void 0);
class BalanceSheetQueryResponseDto {
}
exports.BalanceSheetQueryResponseDto = BalanceSheetQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column display type',
        enum: ['total', 'date_periods'],
    }),
    __metadata("design:type", String)
], BalanceSheetQueryResponseDto.prototype, "displayColumnsType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column grouping',
        enum: ['day', 'month', 'year', 'quarter'],
    }),
    __metadata("design:type", String)
], BalanceSheetQueryResponseDto.prototype, "displayColumnsBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    __metadata("design:type", String)
], BalanceSheetQueryResponseDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date' }),
    __metadata("design:type", String)
], BalanceSheetQueryResponseDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], BalanceSheetQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude zero balance accounts' }),
    __metadata("design:type", Boolean)
], BalanceSheetQueryResponseDto.prototype, "noneZero", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude accounts with no transactions' }),
    __metadata("design:type", Boolean)
], BalanceSheetQueryResponseDto.prototype, "noneTransactions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Accounting basis', enum: AccountingBasis_1.AccountingBasis }),
    __metadata("design:type", String)
], BalanceSheetQueryResponseDto.prototype, "basis", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], BalanceSheetQueryResponseDto.prototype, "accountIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show percentage of column' }),
    __metadata("design:type", Boolean)
], BalanceSheetQueryResponseDto.prototype, "percentageOfColumn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show percentage of row' }),
    __metadata("design:type", Boolean)
], BalanceSheetQueryResponseDto.prototype, "percentageOfRow", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Include previous period' }),
    __metadata("design:type", Boolean)
], BalanceSheetQueryResponseDto.prototype, "previousPeriod", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show previous period amount change' }),
    __metadata("design:type", Boolean)
], BalanceSheetQueryResponseDto.prototype, "previousPeriodAmountChange", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show previous period percentage change' }),
    __metadata("design:type", Boolean)
], BalanceSheetQueryResponseDto.prototype, "previousPeriodPercentageChange", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Include previous year' }),
    __metadata("design:type", Boolean)
], BalanceSheetQueryResponseDto.prototype, "previousYear", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show previous year amount change' }),
    __metadata("design:type", Boolean)
], BalanceSheetQueryResponseDto.prototype, "previousYearAmountChange", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show previous year percentage change' }),
    __metadata("design:type", Boolean)
], BalanceSheetQueryResponseDto.prototype, "previousYearPercentageChange", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Column the accounts are sorted by',
        enum: Object.values(tableColumnKeys_1.BALANCE_SHEET_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], BalanceSheetQueryResponseDto.prototype, "columnSortBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Sort order of the accounts',
        enum: ['asc', 'desc'],
    }),
    __metadata("design:type", String)
], BalanceSheetQueryResponseDto.prototype, "sortOrder", void 0);
class BalanceSheetResponseDto {
}
exports.BalanceSheetResponseDto = BalanceSheetResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: BalanceSheetQueryResponseDto,
    }),
    __metadata("design:type", BalanceSheetQueryResponseDto)
], BalanceSheetResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Hierarchical balance sheet data',
        type: [BalanceSheetDataNodeDto],
    }),
    __metadata("design:type", Array)
], BalanceSheetResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: BalanceSheetMetaDto }),
    __metadata("design:type", BalanceSheetMetaDto)
], BalanceSheetResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "BalanceSheetTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "BalanceSheetTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class BalanceSheetTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.BalanceSheetTableColumnDto = BalanceSheetTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.BALANCE_SHEET_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], BalanceSheetTableColumnDto.prototype, "key", void 0);
class BalanceSheetTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.BalanceSheetTableDataDto = BalanceSheetTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [BalanceSheetTableColumnDto],
    }),
    __metadata("design:type", Array)
], BalanceSheetTableDataDto.prototype, "columns", void 0);
class BalanceSheetTableResponseDto {
}
exports.BalanceSheetTableResponseDto = BalanceSheetTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => BalanceSheetTableDataDto,
    }),
    __metadata("design:type", BalanceSheetTableDataDto)
], BalanceSheetTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: BalanceSheetQueryResponseDto,
    }),
    __metadata("design:type", BalanceSheetQueryResponseDto)
], BalanceSheetTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: BalanceSheetMetaDto }),
    __metadata("design:type", BalanceSheetMetaDto)
], BalanceSheetTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=BalanceSheetResponse.dto.js.map