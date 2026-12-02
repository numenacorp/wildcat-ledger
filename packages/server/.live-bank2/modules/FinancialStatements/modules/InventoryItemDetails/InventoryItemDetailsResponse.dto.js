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
exports.InventoryItemDetailsTableResponseDto = exports.InventoryItemDetailsTableDataDto = exports.InventoryItemDetailsTableColumnDto = exports.InventoryItemDetailsTableRowDto = exports.InventoryItemDetailsTableCellDto = exports.InventoryItemDetailsResponseDto = exports.InventoryItemDetailsQueryResponseDto = exports.InventoryItemDetailsMetaDto = exports.InventoryItemDetailDto = exports.InventoryItemTransactionDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class InventoryItemTransactionDto {
}
exports.InventoryItemTransactionDto = InventoryItemTransactionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction date' }),
    __metadata("design:type", String)
], InventoryItemTransactionDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date' }),
    __metadata("design:type", String)
], InventoryItemTransactionDto.prototype, "dateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction type' }),
    __metadata("design:type", String)
], InventoryItemTransactionDto.prototype, "transactionType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Reference ID', type: Number }),
    __metadata("design:type", Number)
], InventoryItemTransactionDto.prototype, "referenceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction number' }),
    __metadata("design:type", String)
], InventoryItemTransactionDto.prototype, "transactionNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Transaction description' }),
    __metadata("design:type", String)
], InventoryItemTransactionDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Quantity', type: Number }),
    __metadata("design:type", Number)
], InventoryItemTransactionDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Rate', type: Number }),
    __metadata("design:type", Number)
], InventoryItemTransactionDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total amount', type: FinancialReportResponse_dto_1.FinancialReportTotalDto }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], InventoryItemTransactionDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Running quantity', type: Number }),
    __metadata("design:type", Number)
], InventoryItemTransactionDto.prototype, "runningQuantity", void 0);
class InventoryItemDetailDto {
}
exports.InventoryItemDetailDto = InventoryItemDetailDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item ID', type: Number }),
    __metadata("design:type", Number)
], InventoryItemDetailDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item name' }),
    __metadata("design:type", String)
], InventoryItemDetailDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item code' }),
    __metadata("design:type", String)
], InventoryItemDetailDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Opening quantity', type: Number }),
    __metadata("design:type", Number)
], InventoryItemDetailDto.prototype, "openingQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Closing quantity', type: Number }),
    __metadata("design:type", Number)
], InventoryItemDetailDto.prototype, "closingQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Item transactions',
        type: [InventoryItemTransactionDto],
    }),
    __metadata("design:type", Array)
], InventoryItemDetailDto.prototype, "transactions", void 0);
class InventoryItemDetailsMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.InventoryItemDetailsMetaDto = InventoryItemDetailsMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted from date' }),
    __metadata("design:type", String)
], InventoryItemDetailsMetaDto.prototype, "formattedFromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted to date' }),
    __metadata("design:type", String)
], InventoryItemDetailsMetaDto.prototype, "formattedToDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], InventoryItemDetailsMetaDto.prototype, "formattedDateRange", void 0);
class InventoryItemDetailsQueryResponseDto {
}
exports.InventoryItemDetailsQueryResponseDto = InventoryItemDetailsQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    __metadata("design:type", String)
], InventoryItemDetailsQueryResponseDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date' }),
    __metadata("design:type", String)
], InventoryItemDetailsQueryResponseDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], InventoryItemDetailsQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], InventoryItemDetailsQueryResponseDto.prototype, "itemsIds", void 0);
class InventoryItemDetailsResponseDto {
}
exports.InventoryItemDetailsResponseDto = InventoryItemDetailsResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: InventoryItemDetailsQueryResponseDto,
    }),
    __metadata("design:type", InventoryItemDetailsQueryResponseDto)
], InventoryItemDetailsResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Inventory items with details',
        type: [InventoryItemDetailDto],
    }),
    __metadata("design:type", Array)
], InventoryItemDetailsResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: InventoryItemDetailsMetaDto,
    }),
    __metadata("design:type", InventoryItemDetailsMetaDto)
], InventoryItemDetailsResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "InventoryItemDetailsTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "InventoryItemDetailsTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class InventoryItemDetailsTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.InventoryItemDetailsTableColumnDto = InventoryItemDetailsTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.INVENTORY_ITEM_DETAILS_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], InventoryItemDetailsTableColumnDto.prototype, "key", void 0);
class InventoryItemDetailsTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.InventoryItemDetailsTableDataDto = InventoryItemDetailsTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [InventoryItemDetailsTableColumnDto],
    }),
    __metadata("design:type", Array)
], InventoryItemDetailsTableDataDto.prototype, "columns", void 0);
class InventoryItemDetailsTableResponseDto {
}
exports.InventoryItemDetailsTableResponseDto = InventoryItemDetailsTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => InventoryItemDetailsTableDataDto,
    }),
    __metadata("design:type", InventoryItemDetailsTableDataDto)
], InventoryItemDetailsTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: InventoryItemDetailsQueryResponseDto,
    }),
    __metadata("design:type", InventoryItemDetailsQueryResponseDto)
], InventoryItemDetailsTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: InventoryItemDetailsMetaDto,
    }),
    __metadata("design:type", InventoryItemDetailsMetaDto)
], InventoryItemDetailsTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=InventoryItemDetailsResponse.dto.js.map