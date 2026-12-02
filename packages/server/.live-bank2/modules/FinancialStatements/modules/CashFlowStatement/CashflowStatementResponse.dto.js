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
exports.CashflowStatementTableResponseDto = exports.CashflowStatementTableDataDto = exports.CashflowStatementTableColumnDto = exports.CashflowStatementTableRowDto = exports.CashflowStatementTableCellDto = exports.CashflowStatementResponseDto = exports.CashflowStatementQueryResponseDto = exports.CashflowStatementMetaDto = exports.CashflowStatementDataNodeDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class CashflowStatementDataNodeDto {
}
exports.CashflowStatementDataNodeDto = CashflowStatementDataNodeDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Node identifier (string for aggregates, number for accounts)',
    }),
    __metadata("design:type", Object)
], CashflowStatementDataNodeDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account or category name' }),
    __metadata("design:type", String)
], CashflowStatementDataNodeDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Type of node',
        enum: ['AGGREGATE', 'ACCOUNT', 'NET_INCOME', 'TOTAL'],
    }),
    __metadata("design:type", String)
], CashflowStatementDataNodeDto.prototype, "nodeType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Node type alias' }),
    __metadata("design:type", String)
], CashflowStatementDataNodeDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total amount information',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], CashflowStatementDataNodeDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Horizontal totals for date periods',
        type: [FinancialReportResponse_dto_1.FinancialReportTotalDto],
    }),
    __metadata("design:type", Array)
], CashflowStatementDataNodeDto.prototype, "horizontalTotals", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Account code' }),
    __metadata("design:type", String)
], CashflowStatementDataNodeDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Display index', type: Number }),
    __metadata("design:type", Number)
], CashflowStatementDataNodeDto.prototype, "index", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Child nodes',
        type: () => [CashflowStatementDataNodeDto],
    }),
    __metadata("design:type", Array)
], CashflowStatementDataNodeDto.prototype, "children", void 0);
class CashflowStatementMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.CashflowStatementMetaDto = CashflowStatementMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted from date' }),
    __metadata("design:type", String)
], CashflowStatementMetaDto.prototype, "formattedFromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted to date' }),
    __metadata("design:type", String)
], CashflowStatementMetaDto.prototype, "formattedToDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], CashflowStatementMetaDto.prototype, "formattedDateRange", void 0);
class CashflowStatementQueryResponseDto {
}
exports.CashflowStatementQueryResponseDto = CashflowStatementQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column display type',
        enum: ['total', 'date_periods'],
    }),
    __metadata("design:type", String)
], CashflowStatementQueryResponseDto.prototype, "displayColumnsType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column grouping',
        enum: ['day', 'month', 'year', 'quarter'],
    }),
    __metadata("design:type", String)
], CashflowStatementQueryResponseDto.prototype, "displayColumnsBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    __metadata("design:type", String)
], CashflowStatementQueryResponseDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date' }),
    __metadata("design:type", String)
], CashflowStatementQueryResponseDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], CashflowStatementQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude zero balance accounts' }),
    __metadata("design:type", Boolean)
], CashflowStatementQueryResponseDto.prototype, "noneZero", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude accounts with no transactions' }),
    __metadata("design:type", Boolean)
], CashflowStatementQueryResponseDto.prototype, "noneTransactions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Accounting basis', enum: AccountingBasis_1.AccountingBasis }),
    __metadata("design:type", String)
], CashflowStatementQueryResponseDto.prototype, "basis", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], CashflowStatementQueryResponseDto.prototype, "accountIds", void 0);
class CashflowStatementResponseDto {
}
exports.CashflowStatementResponseDto = CashflowStatementResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: CashflowStatementQueryResponseDto,
    }),
    __metadata("design:type", CashflowStatementQueryResponseDto)
], CashflowStatementResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Hierarchical cashflow data',
        type: [CashflowStatementDataNodeDto],
    }),
    __metadata("design:type", Array)
], CashflowStatementResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: CashflowStatementMetaDto,
    }),
    __metadata("design:type", CashflowStatementMetaDto)
], CashflowStatementResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "CashflowStatementTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "CashflowStatementTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class CashflowStatementTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.CashflowStatementTableColumnDto = CashflowStatementTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.CASH_FLOW_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], CashflowStatementTableColumnDto.prototype, "key", void 0);
class CashflowStatementTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.CashflowStatementTableDataDto = CashflowStatementTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [CashflowStatementTableColumnDto],
    }),
    __metadata("design:type", Array)
], CashflowStatementTableDataDto.prototype, "columns", void 0);
class CashflowStatementTableResponseDto {
}
exports.CashflowStatementTableResponseDto = CashflowStatementTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => CashflowStatementTableDataDto,
    }),
    __metadata("design:type", CashflowStatementTableDataDto)
], CashflowStatementTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: CashflowStatementQueryResponseDto,
    }),
    __metadata("design:type", CashflowStatementQueryResponseDto)
], CashflowStatementTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: CashflowStatementMetaDto,
    }),
    __metadata("design:type", CashflowStatementMetaDto)
], CashflowStatementTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=CashflowStatementResponse.dto.js.map