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
exports.PurchasesByItemsTableResponseDto = exports.PurchasesByItemsTableDataDto = exports.PurchasesByItemsTableColumnDto = exports.PurchasesByItemsTableRowDto = exports.PurchasesByItemsTableCellDto = exports.PurchasesByItemsResponseDto = exports.PurchasesByItemsQueryResponseDto = exports.PurchasesByItemsMetaDto = exports.PurchasesByItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class PurchasesByItemDto {
}
exports.PurchasesByItemDto = PurchasesByItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item ID', type: Number }),
    __metadata("design:type", Number)
], PurchasesByItemDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item name' }),
    __metadata("design:type", String)
], PurchasesByItemDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item code' }),
    __metadata("design:type", String)
], PurchasesByItemDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item type' }),
    __metadata("design:type", String)
], PurchasesByItemDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Quantity purchased', type: Number }),
    __metadata("design:type", Number)
], PurchasesByItemDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total purchases amount',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], PurchasesByItemDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Average cost', type: Number }),
    __metadata("design:type", Number)
], PurchasesByItemDto.prototype, "averageCost", void 0);
class PurchasesByItemsMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.PurchasesByItemsMetaDto = PurchasesByItemsMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted from date' }),
    __metadata("design:type", String)
], PurchasesByItemsMetaDto.prototype, "formattedFromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted to date' }),
    __metadata("design:type", String)
], PurchasesByItemsMetaDto.prototype, "formattedToDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], PurchasesByItemsMetaDto.prototype, "formattedDateRange", void 0);
class PurchasesByItemsQueryResponseDto {
}
exports.PurchasesByItemsQueryResponseDto = PurchasesByItemsQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    __metadata("design:type", String)
], PurchasesByItemsQueryResponseDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date' }),
    __metadata("design:type", String)
], PurchasesByItemsQueryResponseDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], PurchasesByItemsQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], PurchasesByItemsQueryResponseDto.prototype, "itemsIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendor IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], PurchasesByItemsQueryResponseDto.prototype, "vendorsIds", void 0);
class PurchasesByItemsResponseDto {
}
exports.PurchasesByItemsResponseDto = PurchasesByItemsResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: PurchasesByItemsQueryResponseDto,
    }),
    __metadata("design:type", PurchasesByItemsQueryResponseDto)
], PurchasesByItemsResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Purchases by items',
        type: [PurchasesByItemDto],
    }),
    __metadata("design:type", Array)
], PurchasesByItemsResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: PurchasesByItemsMetaDto,
    }),
    __metadata("design:type", PurchasesByItemsMetaDto)
], PurchasesByItemsResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "PurchasesByItemsTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "PurchasesByItemsTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class PurchasesByItemsTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.PurchasesByItemsTableColumnDto = PurchasesByItemsTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.PURCHASES_BY_ITEMS_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], PurchasesByItemsTableColumnDto.prototype, "key", void 0);
class PurchasesByItemsTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.PurchasesByItemsTableDataDto = PurchasesByItemsTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [PurchasesByItemsTableColumnDto],
    }),
    __metadata("design:type", Array)
], PurchasesByItemsTableDataDto.prototype, "columns", void 0);
class PurchasesByItemsTableResponseDto {
}
exports.PurchasesByItemsTableResponseDto = PurchasesByItemsTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => PurchasesByItemsTableDataDto,
    }),
    __metadata("design:type", PurchasesByItemsTableDataDto)
], PurchasesByItemsTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: PurchasesByItemsQueryResponseDto,
    }),
    __metadata("design:type", PurchasesByItemsQueryResponseDto)
], PurchasesByItemsTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: PurchasesByItemsMetaDto,
    }),
    __metadata("design:type", PurchasesByItemsMetaDto)
], PurchasesByItemsTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=PurchasesByItemsResponse.dto.js.map