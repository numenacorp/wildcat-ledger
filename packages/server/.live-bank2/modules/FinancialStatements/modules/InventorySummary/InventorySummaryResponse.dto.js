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
exports.InventorySummaryTableResponseDto = exports.InventorySummaryTableDataDto = exports.InventorySummaryTableColumnDto = exports.InventorySummaryTableRowDto = exports.InventorySummaryTableCellDto = exports.InventorySummaryResponseDto = exports.InventorySummaryQueryResponseDto = exports.InventorySummaryMetaDto = exports.InventorySummaryDataDto = exports.InventorySummaryTotalDto = exports.InventorySummaryItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class InventorySummaryItemDto {
}
exports.InventorySummaryItemDto = InventorySummaryItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item ID', type: Number }),
    __metadata("design:type", Number)
], InventorySummaryItemDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item name' }),
    __metadata("design:type", String)
], InventorySummaryItemDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item code' }),
    __metadata("design:type", String)
], InventorySummaryItemDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Opening stock quantity', type: Number }),
    __metadata("design:type", Number)
], InventorySummaryItemDto.prototype, "openingStock", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Quantity received in the period', type: Number }),
    __metadata("design:type", Number)
], InventorySummaryItemDto.prototype, "quantityIn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Quantity issued out in the period',
        type: Number,
    }),
    __metadata("design:type", Number)
], InventorySummaryItemDto.prototype, "quantityOut", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Closing stock quantity', type: Number }),
    __metadata("design:type", Number)
], InventorySummaryItemDto.prototype, "closingStock", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted opening stock quantity' }),
    __metadata("design:type", String)
], InventorySummaryItemDto.prototype, "openingStockFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted quantity in' }),
    __metadata("design:type", String)
], InventorySummaryItemDto.prototype, "quantityInFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted quantity out' }),
    __metadata("design:type", String)
], InventorySummaryItemDto.prototype, "quantityOutFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted closing stock quantity' }),
    __metadata("design:type", String)
], InventorySummaryItemDto.prototype, "closingStockFormatted", void 0);
class InventorySummaryTotalDto {
}
exports.InventorySummaryTotalDto = InventorySummaryTotalDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total opening stock quantity', type: Number }),
    __metadata("design:type", Number)
], InventorySummaryTotalDto.prototype, "openingStock", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total quantity in', type: Number }),
    __metadata("design:type", Number)
], InventorySummaryTotalDto.prototype, "quantityIn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total quantity out', type: Number }),
    __metadata("design:type", Number)
], InventorySummaryTotalDto.prototype, "quantityOut", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total closing stock quantity', type: Number }),
    __metadata("design:type", Number)
], InventorySummaryTotalDto.prototype, "closingStock", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted total opening stock quantity' }),
    __metadata("design:type", String)
], InventorySummaryTotalDto.prototype, "openingStockFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted total quantity in' }),
    __metadata("design:type", String)
], InventorySummaryTotalDto.prototype, "quantityInFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted total quantity out' }),
    __metadata("design:type", String)
], InventorySummaryTotalDto.prototype, "quantityOutFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted total closing stock quantity' }),
    __metadata("design:type", String)
], InventorySummaryTotalDto.prototype, "closingStockFormatted", void 0);
class InventorySummaryDataDto {
}
exports.InventorySummaryDataDto = InventorySummaryDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Inventory summary items',
        type: [InventorySummaryItemDto],
    }),
    __metadata("design:type", Array)
], InventorySummaryDataDto.prototype, "items", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Inventory summary totals',
        type: InventorySummaryTotalDto,
    }),
    __metadata("design:type", InventorySummaryTotalDto)
], InventorySummaryDataDto.prototype, "total", void 0);
class InventorySummaryMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.InventorySummaryMetaDto = InventorySummaryMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted from date' }),
    __metadata("design:type", String)
], InventorySummaryMetaDto.prototype, "formattedFromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted to date' }),
    __metadata("design:type", String)
], InventorySummaryMetaDto.prototype, "formattedToDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], InventorySummaryMetaDto.prototype, "formattedDateRange", void 0);
class InventorySummaryQueryResponseDto {
}
exports.InventorySummaryQueryResponseDto = InventorySummaryQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'From date' }),
    __metadata("design:type", String)
], InventorySummaryQueryResponseDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'To date' }),
    __metadata("design:type", String)
], InventorySummaryQueryResponseDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], InventorySummaryQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude items without transactions' }),
    __metadata("design:type", Boolean)
], InventorySummaryQueryResponseDto.prototype, "noneTransactions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], InventorySummaryQueryResponseDto.prototype, "itemsIds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Warehouse IDs to include',
        type: [Number],
    }),
    __metadata("design:type", Array)
], InventorySummaryQueryResponseDto.prototype, "warehousesIds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Branch IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], InventorySummaryQueryResponseDto.prototype, "branchesIds", void 0);
class InventorySummaryResponseDto {
}
exports.InventorySummaryResponseDto = InventorySummaryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: InventorySummaryQueryResponseDto,
    }),
    __metadata("design:type", InventorySummaryQueryResponseDto)
], InventorySummaryResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Inventory summary data',
        type: InventorySummaryDataDto,
    }),
    __metadata("design:type", InventorySummaryDataDto)
], InventorySummaryResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: InventorySummaryMetaDto,
    }),
    __metadata("design:type", InventorySummaryMetaDto)
], InventorySummaryResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "InventorySummaryTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "InventorySummaryTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class InventorySummaryTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.InventorySummaryTableColumnDto = InventorySummaryTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.INVENTORY_SUMMARY_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], InventorySummaryTableColumnDto.prototype, "key", void 0);
class InventorySummaryTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.InventorySummaryTableDataDto = InventorySummaryTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [InventorySummaryTableColumnDto],
    }),
    __metadata("design:type", Array)
], InventorySummaryTableDataDto.prototype, "columns", void 0);
class InventorySummaryTableResponseDto {
}
exports.InventorySummaryTableResponseDto = InventorySummaryTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => InventorySummaryTableDataDto,
    }),
    __metadata("design:type", InventorySummaryTableDataDto)
], InventorySummaryTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: InventorySummaryQueryResponseDto,
    }),
    __metadata("design:type", InventorySummaryQueryResponseDto)
], InventorySummaryTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: InventorySummaryMetaDto,
    }),
    __metadata("design:type", InventorySummaryMetaDto)
], InventorySummaryTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=InventorySummaryResponse.dto.js.map