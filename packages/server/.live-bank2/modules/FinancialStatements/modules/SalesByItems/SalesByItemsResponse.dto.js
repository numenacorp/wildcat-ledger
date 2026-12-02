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
exports.SalesByItemsTableResponseDto = exports.SalesByItemsTableDataDto = exports.SalesByItemsTableColumnDto = exports.SalesByItemsTableRowDto = exports.SalesByItemsTableCellDto = exports.SalesByItemsResponseDto = exports.SalesByItemsQueryResponseDto = exports.SalesByItemsMetaDto = exports.SalesByItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class SalesByItemDto {
}
exports.SalesByItemDto = SalesByItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item ID', type: Number }),
    __metadata("design:type", Number)
], SalesByItemDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item name' }),
    __metadata("design:type", String)
], SalesByItemDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item code' }),
    __metadata("design:type", String)
], SalesByItemDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item type' }),
    __metadata("design:type", String)
], SalesByItemDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Quantity sold', type: Number }),
    __metadata("design:type", Number)
], SalesByItemDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total sales amount',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], SalesByItemDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Average price', type: Number }),
    __metadata("design:type", Number)
], SalesByItemDto.prototype, "averagePrice", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'COGS', type: FinancialReportResponse_dto_1.FinancialReportTotalDto }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], SalesByItemDto.prototype, "cogs", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Profit', type: FinancialReportResponse_dto_1.FinancialReportTotalDto }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], SalesByItemDto.prototype, "profit", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Profit percentage', type: Number }),
    __metadata("design:type", Number)
], SalesByItemDto.prototype, "profitPercentage", void 0);
class SalesByItemsMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.SalesByItemsMetaDto = SalesByItemsMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted from date' }),
    __metadata("design:type", String)
], SalesByItemsMetaDto.prototype, "formattedFromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted to date' }),
    __metadata("design:type", String)
], SalesByItemsMetaDto.prototype, "formattedToDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], SalesByItemsMetaDto.prototype, "formattedDateRange", void 0);
class SalesByItemsQueryResponseDto {
}
exports.SalesByItemsQueryResponseDto = SalesByItemsQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    __metadata("design:type", String)
], SalesByItemsQueryResponseDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date' }),
    __metadata("design:type", String)
], SalesByItemsQueryResponseDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], SalesByItemsQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], SalesByItemsQueryResponseDto.prototype, "itemsIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Customer IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], SalesByItemsQueryResponseDto.prototype, "customersIds", void 0);
class SalesByItemsResponseDto {
}
exports.SalesByItemsResponseDto = SalesByItemsResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: SalesByItemsQueryResponseDto,
    }),
    __metadata("design:type", SalesByItemsQueryResponseDto)
], SalesByItemsResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sales by items', type: [SalesByItemDto] }),
    __metadata("design:type", Array)
], SalesByItemsResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: SalesByItemsMetaDto }),
    __metadata("design:type", SalesByItemsMetaDto)
], SalesByItemsResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "SalesByItemsTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "SalesByItemsTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class SalesByItemsTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.SalesByItemsTableColumnDto = SalesByItemsTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.SALES_BY_ITEMS_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], SalesByItemsTableColumnDto.prototype, "key", void 0);
class SalesByItemsTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.SalesByItemsTableDataDto = SalesByItemsTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [SalesByItemsTableColumnDto],
    }),
    __metadata("design:type", Array)
], SalesByItemsTableDataDto.prototype, "columns", void 0);
class SalesByItemsTableResponseDto {
}
exports.SalesByItemsTableResponseDto = SalesByItemsTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => SalesByItemsTableDataDto,
    }),
    __metadata("design:type", SalesByItemsTableDataDto)
], SalesByItemsTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: SalesByItemsQueryResponseDto,
    }),
    __metadata("design:type", SalesByItemsQueryResponseDto)
], SalesByItemsTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: SalesByItemsMetaDto }),
    __metadata("design:type", SalesByItemsMetaDto)
], SalesByItemsTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=SalesByItemsResponse.dto.js.map