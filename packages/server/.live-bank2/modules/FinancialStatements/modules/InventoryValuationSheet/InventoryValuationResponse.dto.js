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
exports.InventoryValuationTableResponseDto = exports.InventoryValuationTableDataDto = exports.InventoryValuationTableColumnDto = exports.InventoryValuationTableRowDto = exports.InventoryValuationTableCellDto = exports.InventoryValuationResponseDto = exports.InventoryValuationQueryResponseDto = exports.InventoryValuationMetaDto = exports.InventoryValuationItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class InventoryValuationItemDto {
}
exports.InventoryValuationItemDto = InventoryValuationItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item ID', type: Number }),
    __metadata("design:type", Number)
], InventoryValuationItemDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item name' }),
    __metadata("design:type", String)
], InventoryValuationItemDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item code' }),
    __metadata("design:type", String)
], InventoryValuationItemDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item type' }),
    __metadata("design:type", String)
], InventoryValuationItemDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Quantity on hand', type: Number }),
    __metadata("design:type", Number)
], InventoryValuationItemDto.prototype, "quantityOnHand", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Average cost', type: Number }),
    __metadata("design:type", Number)
], InventoryValuationItemDto.prototype, "averageCost", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Total value',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], InventoryValuationItemDto.prototype, "totalValue", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Asset account name' }),
    __metadata("design:type", String)
], InventoryValuationItemDto.prototype, "assetAccountName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Asset account code' }),
    __metadata("design:type", String)
], InventoryValuationItemDto.prototype, "assetAccountCode", void 0);
class InventoryValuationMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.InventoryValuationMetaDto = InventoryValuationMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted as-of date' }),
    __metadata("design:type", String)
], InventoryValuationMetaDto.prototype, "formattedAsDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], InventoryValuationMetaDto.prototype, "formattedDateRange", void 0);
class InventoryValuationQueryResponseDto {
}
exports.InventoryValuationQueryResponseDto = InventoryValuationQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'As-of date' }),
    __metadata("design:type", String)
], InventoryValuationQueryResponseDto.prototype, "asDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], InventoryValuationQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], InventoryValuationQueryResponseDto.prototype, "itemsIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude zero quantity items' }),
    __metadata("design:type", Boolean)
], InventoryValuationQueryResponseDto.prototype, "noneZero", void 0);
class InventoryValuationResponseDto {
}
exports.InventoryValuationResponseDto = InventoryValuationResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: InventoryValuationQueryResponseDto,
    }),
    __metadata("design:type", InventoryValuationQueryResponseDto)
], InventoryValuationResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Inventory items valuation',
        type: [InventoryValuationItemDto],
    }),
    __metadata("design:type", Array)
], InventoryValuationResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: InventoryValuationMetaDto,
    }),
    __metadata("design:type", InventoryValuationMetaDto)
], InventoryValuationResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "InventoryValuationTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "InventoryValuationTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class InventoryValuationTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.InventoryValuationTableColumnDto = InventoryValuationTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.INVENTORY_VALUATION_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], InventoryValuationTableColumnDto.prototype, "key", void 0);
class InventoryValuationTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.InventoryValuationTableDataDto = InventoryValuationTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [InventoryValuationTableColumnDto],
    }),
    __metadata("design:type", Array)
], InventoryValuationTableDataDto.prototype, "columns", void 0);
class InventoryValuationTableResponseDto {
}
exports.InventoryValuationTableResponseDto = InventoryValuationTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => InventoryValuationTableDataDto,
    }),
    __metadata("design:type", InventoryValuationTableDataDto)
], InventoryValuationTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: InventoryValuationQueryResponseDto,
    }),
    __metadata("design:type", InventoryValuationQueryResponseDto)
], InventoryValuationTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: InventoryValuationMetaDto,
    }),
    __metadata("design:type", InventoryValuationMetaDto)
], InventoryValuationTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=InventoryValuationResponse.dto.js.map