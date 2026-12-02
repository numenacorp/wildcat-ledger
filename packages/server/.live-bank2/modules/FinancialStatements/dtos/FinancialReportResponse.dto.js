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
exports.BaseFinancialTableResponseDto = exports.BaseFinancialReportResponseDto = exports.FinancialTableDataDto = exports.FinancialTableColumnDto = exports.FinancialTableRowDto = exports.FinancialTableCellDto = exports.FinancialReportMetaDto = exports.FinancialReportPercentageDto = exports.FinancialReportTotalDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class FinancialReportTotalDto {
}
exports.FinancialReportTotalDto = FinancialReportTotalDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Numeric amount', type: Number }),
    __metadata("design:type", Number)
], FinancialReportTotalDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted amount string' }),
    __metadata("design:type", String)
], FinancialReportTotalDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Currency code' }),
    __metadata("design:type", String)
], FinancialReportTotalDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Date associated with the total' }),
    __metadata("design:type", Object)
], FinancialReportTotalDto.prototype, "date", void 0);
class FinancialReportPercentageDto {
}
exports.FinancialReportPercentageDto = FinancialReportPercentageDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Percentage amount', type: Number }),
    __metadata("design:type", Number)
], FinancialReportPercentageDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted percentage string' }),
    __metadata("design:type", String)
], FinancialReportPercentageDto.prototype, "formattedAmount", void 0);
class FinancialReportMetaDto {
}
exports.FinancialReportMetaDto = FinancialReportMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Organization name' }),
    __metadata("design:type", String)
], FinancialReportMetaDto.prototype, "organizationName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Base currency code' }),
    __metadata("design:type", String)
], FinancialReportMetaDto.prototype, "baseCurrency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Date format string' }),
    __metadata("design:type", String)
], FinancialReportMetaDto.prototype, "dateFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether cost computation is running' }),
    __metadata("design:type", Boolean)
], FinancialReportMetaDto.prototype, "isCostComputeRunning", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sheet name' }),
    __metadata("design:type", String)
], FinancialReportMetaDto.prototype, "sheetName", void 0);
class FinancialTableCellDto {
}
exports.FinancialTableCellDto = FinancialTableCellDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Cell key' }),
    __metadata("design:type", String)
], FinancialTableCellDto.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Cell value' }),
    __metadata("design:type", String)
], FinancialTableCellDto.prototype, "value", void 0);
class FinancialTableRowDto {
}
exports.FinancialTableRowDto = FinancialTableRowDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Cell data for this row',
        type: [FinancialTableCellDto],
    }),
    __metadata("design:type", Array)
], FinancialTableRowDto.prototype, "cells", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Row type classifications', type: [String] }),
    __metadata("design:type", Array)
], FinancialTableRowDto.prototype, "rowTypes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Row identifier' }),
    __metadata("design:type", Object)
], FinancialTableRowDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Row-level metadata (e.g. transaction reference link)',
    }),
    __metadata("design:type", Object)
], FinancialTableRowDto.prototype, "meta", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Child rows',
        type: () => [FinancialTableRowDto],
    }),
    __metadata("design:type", Array)
], FinancialTableRowDto.prototype, "children", void 0);
class FinancialTableColumnDto {
}
exports.FinancialTableColumnDto = FinancialTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Column key' }),
    __metadata("design:type", String)
], FinancialTableColumnDto.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Column header label' }),
    __metadata("design:type", String)
], FinancialTableColumnDto.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Cell position index', type: Number }),
    __metadata("design:type", Number)
], FinancialTableColumnDto.prototype, "cellIndex", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Nested column definitions',
        type: () => [FinancialTableColumnDto],
    }),
    __metadata("design:type", Array)
], FinancialTableColumnDto.prototype, "children", void 0);
class FinancialTableDataDto {
}
exports.FinancialTableDataDto = FinancialTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [FinancialTableColumnDto],
    }),
    __metadata("design:type", Array)
], FinancialTableDataDto.prototype, "columns", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Table row data', type: [FinancialTableRowDto] }),
    __metadata("design:type", Array)
], FinancialTableDataDto.prototype, "rows", void 0);
class BaseFinancialReportResponseDto {
}
exports.BaseFinancialReportResponseDto = BaseFinancialReportResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: FinancialReportMetaDto }),
    __metadata("design:type", FinancialReportMetaDto)
], BaseFinancialReportResponseDto.prototype, "meta", void 0);
class BaseFinancialTableResponseDto {
}
exports.BaseFinancialTableResponseDto = BaseFinancialTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: FinancialTableDataDto,
    }),
    __metadata("design:type", FinancialTableDataDto)
], BaseFinancialTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: FinancialReportMetaDto }),
    __metadata("design:type", FinancialReportMetaDto)
], BaseFinancialTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=FinancialReportResponse.dto.js.map