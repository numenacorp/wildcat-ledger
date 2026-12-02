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
exports.APAgingSummaryTableResponseDto = exports.APAgingSummaryTableDataDto = exports.APAgingSummaryTableColumnDto = exports.APAgingSummaryTableRowDto = exports.APAgingSummaryTableCellDto = exports.APAgingSummaryResponseDto = exports.APAgingSummaryQueryResponseDto = exports.APAgingSummaryMetaDto = exports.APAgingSummaryDataDto = exports.APAgingVendorDto = exports.APAgingPeriodTotalDto = exports.APAgingPeriodDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class APAgingPeriodDto {
}
exports.APAgingPeriodDto = APAgingPeriodDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'From period date' }),
    __metadata("design:type", String)
], APAgingPeriodDto.prototype, "fromPeriod", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'To period date' }),
    __metadata("design:type", String)
], APAgingPeriodDto.prototype, "toPeriod", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Before days', type: Number }),
    __metadata("design:type", Number)
], APAgingPeriodDto.prototype, "beforeDays", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'To days', type: Number }),
    __metadata("design:type", Number)
], APAgingPeriodDto.prototype, "toDays", void 0);
class APAgingPeriodTotalDto extends APAgingPeriodDto {
}
exports.APAgingPeriodTotalDto = APAgingPeriodTotalDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Period total', type: FinancialReportResponse_dto_1.FinancialReportTotalDto }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], APAgingPeriodTotalDto.prototype, "total", void 0);
class APAgingVendorDto {
}
exports.APAgingVendorDto = APAgingVendorDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendor name' }),
    __metadata("design:type", String)
], APAgingVendorDto.prototype, "vendorName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Current balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], APAgingVendorDto.prototype, "current", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Aging periods', type: [APAgingPeriodTotalDto] }),
    __metadata("design:type", Array)
], APAgingVendorDto.prototype, "aging", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendor total', type: FinancialReportResponse_dto_1.FinancialReportTotalDto }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], APAgingVendorDto.prototype, "total", void 0);
class APAgingSummaryDataDto {
}
exports.APAgingSummaryDataDto = APAgingSummaryDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendors aging data', type: [APAgingVendorDto] }),
    __metadata("design:type", Array)
], APAgingSummaryDataDto.prototype, "vendors", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Current total', type: FinancialReportResponse_dto_1.FinancialReportTotalDto }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], APAgingSummaryDataDto.prototype, "current", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Aging totals', type: [APAgingPeriodTotalDto] }),
    __metadata("design:type", Array)
], APAgingSummaryDataDto.prototype, "aging", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Grand total', type: FinancialReportResponse_dto_1.FinancialReportTotalDto }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], APAgingSummaryDataDto.prototype, "total", void 0);
class APAgingSummaryMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.APAgingSummaryMetaDto = APAgingSummaryMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted as-of date' }),
    __metadata("design:type", String)
], APAgingSummaryMetaDto.prototype, "formattedAsDate", void 0);
class APAgingSummaryQueryResponseDto {
}
exports.APAgingSummaryQueryResponseDto = APAgingSummaryQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'As-of date' }),
    __metadata("design:type", String)
], APAgingSummaryQueryResponseDto.prototype, "asDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Aging days before', type: Number }),
    __metadata("design:type", Number)
], APAgingSummaryQueryResponseDto.prototype, "agingDaysBefore", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Number of aging periods', type: Number }),
    __metadata("design:type", Number)
], APAgingSummaryQueryResponseDto.prototype, "agingPeriods", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], APAgingSummaryQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendor IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], APAgingSummaryQueryResponseDto.prototype, "vendorsIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Branch IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], APAgingSummaryQueryResponseDto.prototype, "branchesIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude zero balance accounts' }),
    __metadata("design:type", Boolean)
], APAgingSummaryQueryResponseDto.prototype, "noneZero", void 0);
class APAgingSummaryResponseDto {
}
exports.APAgingSummaryResponseDto = APAgingSummaryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Aging summary data',
        type: APAgingSummaryDataDto,
    }),
    __metadata("design:type", APAgingSummaryDataDto)
], APAgingSummaryResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: APAgingSummaryMetaDto }),
    __metadata("design:type", APAgingSummaryMetaDto)
], APAgingSummaryResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "APAgingSummaryTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "APAgingSummaryTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class APAgingSummaryTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.APAgingSummaryTableColumnDto = APAgingSummaryTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.AGING_SUMMARY_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], APAgingSummaryTableColumnDto.prototype, "key", void 0);
class APAgingSummaryTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.APAgingSummaryTableDataDto = APAgingSummaryTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [APAgingSummaryTableColumnDto],
    }),
    __metadata("design:type", Array)
], APAgingSummaryTableDataDto.prototype, "columns", void 0);
class APAgingSummaryTableResponseDto {
}
exports.APAgingSummaryTableResponseDto = APAgingSummaryTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => APAgingSummaryTableDataDto,
    }),
    __metadata("design:type", APAgingSummaryTableDataDto)
], APAgingSummaryTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: APAgingSummaryQueryResponseDto,
    }),
    __metadata("design:type", APAgingSummaryQueryResponseDto)
], APAgingSummaryTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: APAgingSummaryMetaDto }),
    __metadata("design:type", APAgingSummaryMetaDto)
], APAgingSummaryTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=APAgingSummaryResponse.dto.js.map