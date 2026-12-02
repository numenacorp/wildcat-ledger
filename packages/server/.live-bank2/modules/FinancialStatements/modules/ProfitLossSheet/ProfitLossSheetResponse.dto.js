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
exports.ProfitLossSheetTableResponseDto = exports.ProfitLossSheetTableDataDto = exports.ProfitLossSheetTableColumnDto = exports.ProfitLossSheetTableRowDto = exports.ProfitLossSheetTableCellDto = exports.ProfitLossSheetResponseDto = exports.ProfitLossSheetQueryResponseDto = exports.ProfitLossSheetMetaDto = exports.ProfitLossSheetDataNodeDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class ProfitLossSheetDataNodeDto {
}
exports.ProfitLossSheetDataNodeDto = ProfitLossSheetDataNodeDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Node identifier (string for aggregates, number for accounts)',
    }),
    __metadata("design:type", Object)
], ProfitLossSheetDataNodeDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account or category name' }),
    __metadata("design:type", String)
], ProfitLossSheetDataNodeDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Type of node',
        enum: ['ACCOUNTS', 'ACCOUNT', 'EQUATION', 'TOTAL'],
    }),
    __metadata("design:type", String)
], ProfitLossSheetDataNodeDto.prototype, "nodeType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Node type alias' }),
    __metadata("design:type", String)
], ProfitLossSheetDataNodeDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total amount information',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], ProfitLossSheetDataNodeDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Horizontal totals for date periods',
        type: [FinancialReportResponse_dto_1.FinancialReportTotalDto],
    }),
    __metadata("design:type", Array)
], ProfitLossSheetDataNodeDto.prototype, "horizontalTotals", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Percentage of income',
        type: FinancialReportResponse_dto_1.FinancialReportPercentageDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportPercentageDto)
], ProfitLossSheetDataNodeDto.prototype, "percentageIncome", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Percentage of expense',
        type: FinancialReportResponse_dto_1.FinancialReportPercentageDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportPercentageDto)
], ProfitLossSheetDataNodeDto.prototype, "percentageExpense", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Percentage of row',
        type: FinancialReportResponse_dto_1.FinancialReportPercentageDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportPercentageDto)
], ProfitLossSheetDataNodeDto.prototype, "percentageRow", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Percentage of column',
        type: FinancialReportResponse_dto_1.FinancialReportPercentageDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportPercentageDto)
], ProfitLossSheetDataNodeDto.prototype, "percentageColumn", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Previous period total',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], ProfitLossSheetDataNodeDto.prototype, "previousPeriod", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Previous period change',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], ProfitLossSheetDataNodeDto.prototype, "previousPeriodChange", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Previous period percentage',
        type: FinancialReportResponse_dto_1.FinancialReportPercentageDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportPercentageDto)
], ProfitLossSheetDataNodeDto.prototype, "previousPeriodPercentage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Previous year total',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], ProfitLossSheetDataNodeDto.prototype, "previousYear", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Previous year change',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], ProfitLossSheetDataNodeDto.prototype, "previousYearChange", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Previous year percentage',
        type: FinancialReportResponse_dto_1.FinancialReportPercentageDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportPercentageDto)
], ProfitLossSheetDataNodeDto.prototype, "previousYearPercentage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Account code' }),
    __metadata("design:type", String)
], ProfitLossSheetDataNodeDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Display index', type: Number }),
    __metadata("design:type", Number)
], ProfitLossSheetDataNodeDto.prototype, "index", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Child nodes',
        type: () => [ProfitLossSheetDataNodeDto],
    }),
    __metadata("design:type", Array)
], ProfitLossSheetDataNodeDto.prototype, "children", void 0);
class ProfitLossSheetMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.ProfitLossSheetMetaDto = ProfitLossSheetMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted from date' }),
    __metadata("design:type", String)
], ProfitLossSheetMetaDto.prototype, "formattedFromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted to date' }),
    __metadata("design:type", String)
], ProfitLossSheetMetaDto.prototype, "formattedToDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], ProfitLossSheetMetaDto.prototype, "formattedDateRange", void 0);
class ProfitLossSheetQueryResponseDto {
}
exports.ProfitLossSheetQueryResponseDto = ProfitLossSheetQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column display type',
        enum: ['total', 'date_periods'],
    }),
    __metadata("design:type", String)
], ProfitLossSheetQueryResponseDto.prototype, "displayColumnsType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column grouping',
        enum: ['day', 'month', 'year', 'quarter'],
    }),
    __metadata("design:type", String)
], ProfitLossSheetQueryResponseDto.prototype, "displayColumnsBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    __metadata("design:type", String)
], ProfitLossSheetQueryResponseDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date' }),
    __metadata("design:type", String)
], ProfitLossSheetQueryResponseDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], ProfitLossSheetQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude zero balance accounts' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryResponseDto.prototype, "noneZero", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude accounts with no transactions' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryResponseDto.prototype, "noneTransactions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Accounting basis', enum: AccountingBasis_1.AccountingBasis }),
    __metadata("design:type", String)
], ProfitLossSheetQueryResponseDto.prototype, "basis", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], ProfitLossSheetQueryResponseDto.prototype, "accountsIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show percentage of column' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryResponseDto.prototype, "percentageColumn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show percentage of row' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryResponseDto.prototype, "percentageRow", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show percentage of income' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryResponseDto.prototype, "percentageIncome", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show percentage of expense' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryResponseDto.prototype, "percentageExpense", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Include previous period' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryResponseDto.prototype, "previousPeriod", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show previous period amount change' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryResponseDto.prototype, "previousPeriodAmountChange", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show previous period percentage change' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryResponseDto.prototype, "previousPeriodPercentageChange", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Include previous year' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryResponseDto.prototype, "previousYear", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show previous year amount change' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryResponseDto.prototype, "previousYearAmountChange", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Show previous year percentage change' }),
    __metadata("design:type", Boolean)
], ProfitLossSheetQueryResponseDto.prototype, "previousYearPercentageChange", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Column the accounts are sorted by',
        enum: Object.values(tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], ProfitLossSheetQueryResponseDto.prototype, "columnSortBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Sort order of the accounts',
        enum: ['asc', 'desc'],
    }),
    __metadata("design:type", String)
], ProfitLossSheetQueryResponseDto.prototype, "sortOrder", void 0);
class ProfitLossSheetResponseDto {
}
exports.ProfitLossSheetResponseDto = ProfitLossSheetResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: ProfitLossSheetQueryResponseDto,
    }),
    __metadata("design:type", ProfitLossSheetQueryResponseDto)
], ProfitLossSheetResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Hierarchical profit/loss data',
        type: [ProfitLossSheetDataNodeDto],
    }),
    __metadata("design:type", Array)
], ProfitLossSheetResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: ProfitLossSheetMetaDto }),
    __metadata("design:type", ProfitLossSheetMetaDto)
], ProfitLossSheetResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "ProfitLossSheetTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "ProfitLossSheetTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class ProfitLossSheetTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.ProfitLossSheetTableColumnDto = ProfitLossSheetTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.PROFIT_LOSS_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], ProfitLossSheetTableColumnDto.prototype, "key", void 0);
class ProfitLossSheetTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.ProfitLossSheetTableDataDto = ProfitLossSheetTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [ProfitLossSheetTableColumnDto],
    }),
    __metadata("design:type", Array)
], ProfitLossSheetTableDataDto.prototype, "columns", void 0);
class ProfitLossSheetTableResponseDto {
}
exports.ProfitLossSheetTableResponseDto = ProfitLossSheetTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => ProfitLossSheetTableDataDto,
    }),
    __metadata("design:type", ProfitLossSheetTableDataDto)
], ProfitLossSheetTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: ProfitLossSheetQueryResponseDto,
    }),
    __metadata("design:type", ProfitLossSheetQueryResponseDto)
], ProfitLossSheetTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: ProfitLossSheetMetaDto }),
    __metadata("design:type", ProfitLossSheetMetaDto)
], ProfitLossSheetTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=ProfitLossSheetResponse.dto.js.map