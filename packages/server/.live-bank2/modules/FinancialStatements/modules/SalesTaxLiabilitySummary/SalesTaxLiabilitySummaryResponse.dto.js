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
exports.SalesTaxLiabilitySummaryTableResponseDto = exports.SalesTaxLiabilitySummaryTableDataDto = exports.SalesTaxLiabilitySummaryTableColumnDto = exports.SalesTaxLiabilitySummaryTableRowDto = exports.SalesTaxLiabilitySummaryTableCellDto = exports.SalesTaxLiabilitySummaryResponseDto = exports.SalesTaxLiabilitySummaryQueryResponseDto = exports.SalesTaxLiabilitySummaryMetaDto = exports.TaxRateSummaryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class TaxRateSummaryDto {
}
exports.TaxRateSummaryDto = TaxRateSummaryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tax rate ID', type: Number }),
    __metadata("design:type", Number)
], TaxRateSummaryDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tax rate name' }),
    __metadata("design:type", String)
], TaxRateSummaryDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tax rate percentage', type: Number }),
    __metadata("design:type", Number)
], TaxRateSummaryDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Taxable amount', type: FinancialReportResponse_dto_1.FinancialReportTotalDto }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], TaxRateSummaryDto.prototype, "taxableAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Tax amount collected',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], TaxRateSummaryDto.prototype, "taxAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total sales (including tax)',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], TaxRateSummaryDto.prototype, "totalSales", void 0);
class SalesTaxLiabilitySummaryMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.SalesTaxLiabilitySummaryMetaDto = SalesTaxLiabilitySummaryMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted from date' }),
    __metadata("design:type", String)
], SalesTaxLiabilitySummaryMetaDto.prototype, "formattedFromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted to date' }),
    __metadata("design:type", String)
], SalesTaxLiabilitySummaryMetaDto.prototype, "formattedToDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], SalesTaxLiabilitySummaryMetaDto.prototype, "formattedDateRange", void 0);
class SalesTaxLiabilitySummaryQueryResponseDto {
}
exports.SalesTaxLiabilitySummaryQueryResponseDto = SalesTaxLiabilitySummaryQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    __metadata("design:type", String)
], SalesTaxLiabilitySummaryQueryResponseDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date' }),
    __metadata("design:type", String)
], SalesTaxLiabilitySummaryQueryResponseDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], SalesTaxLiabilitySummaryQueryResponseDto.prototype, "numberFormat", void 0);
class SalesTaxLiabilitySummaryResponseDto {
}
exports.SalesTaxLiabilitySummaryResponseDto = SalesTaxLiabilitySummaryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: SalesTaxLiabilitySummaryQueryResponseDto,
    }),
    __metadata("design:type", SalesTaxLiabilitySummaryQueryResponseDto)
], SalesTaxLiabilitySummaryResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tax rate summaries', type: [TaxRateSummaryDto] }),
    __metadata("design:type", Array)
], SalesTaxLiabilitySummaryResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: SalesTaxLiabilitySummaryMetaDto,
    }),
    __metadata("design:type", SalesTaxLiabilitySummaryMetaDto)
], SalesTaxLiabilitySummaryResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "SalesTaxLiabilitySummaryTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "SalesTaxLiabilitySummaryTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class SalesTaxLiabilitySummaryTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.SalesTaxLiabilitySummaryTableColumnDto = SalesTaxLiabilitySummaryTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.SALES_TAX_LIABILITY_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], SalesTaxLiabilitySummaryTableColumnDto.prototype, "key", void 0);
class SalesTaxLiabilitySummaryTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.SalesTaxLiabilitySummaryTableDataDto = SalesTaxLiabilitySummaryTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [SalesTaxLiabilitySummaryTableColumnDto],
    }),
    __metadata("design:type", Array)
], SalesTaxLiabilitySummaryTableDataDto.prototype, "columns", void 0);
class SalesTaxLiabilitySummaryTableResponseDto {
}
exports.SalesTaxLiabilitySummaryTableResponseDto = SalesTaxLiabilitySummaryTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => SalesTaxLiabilitySummaryTableDataDto,
    }),
    __metadata("design:type", SalesTaxLiabilitySummaryTableDataDto)
], SalesTaxLiabilitySummaryTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: SalesTaxLiabilitySummaryQueryResponseDto,
    }),
    __metadata("design:type", SalesTaxLiabilitySummaryQueryResponseDto)
], SalesTaxLiabilitySummaryTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: SalesTaxLiabilitySummaryMetaDto,
    }),
    __metadata("design:type", SalesTaxLiabilitySummaryMetaDto)
], SalesTaxLiabilitySummaryTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=SalesTaxLiabilitySummaryResponse.dto.js.map