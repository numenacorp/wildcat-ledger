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
exports.ARAgingSummaryTableResponseDto = exports.ARAgingSummaryTableDataDto = exports.ARAgingSummaryTableColumnDto = exports.ARAgingSummaryTableRowDto = exports.ARAgingSummaryTableCellDto = exports.ARAgingSummaryResponseDto = exports.ARAgingSummaryQueryResponseDto = exports.ARAgingSummaryMetaDto = exports.ARAgingSummaryDataDto = exports.ARAgingCustomerDto = exports.ARAgingPeriodTotalDto = exports.ARAgingPeriodDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class ARAgingPeriodDto {
}
exports.ARAgingPeriodDto = ARAgingPeriodDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'From period date' }),
    __metadata("design:type", String)
], ARAgingPeriodDto.prototype, "fromPeriod", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'To period date' }),
    __metadata("design:type", String)
], ARAgingPeriodDto.prototype, "toPeriod", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Before days', type: Number }),
    __metadata("design:type", Number)
], ARAgingPeriodDto.prototype, "beforeDays", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'To days', type: Number }),
    __metadata("design:type", Number)
], ARAgingPeriodDto.prototype, "toDays", void 0);
class ARAgingPeriodTotalDto extends ARAgingPeriodDto {
}
exports.ARAgingPeriodTotalDto = ARAgingPeriodTotalDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Period total', type: FinancialReportResponse_dto_1.FinancialReportTotalDto }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], ARAgingPeriodTotalDto.prototype, "total", void 0);
class ARAgingCustomerDto {
}
exports.ARAgingCustomerDto = ARAgingCustomerDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Customer name' }),
    __metadata("design:type", String)
], ARAgingCustomerDto.prototype, "customerName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Current balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], ARAgingCustomerDto.prototype, "current", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Aging periods', type: [ARAgingPeriodTotalDto] }),
    __metadata("design:type", Array)
], ARAgingCustomerDto.prototype, "aging", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Customer total', type: FinancialReportResponse_dto_1.FinancialReportTotalDto }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], ARAgingCustomerDto.prototype, "total", void 0);
class ARAgingSummaryDataDto {
}
exports.ARAgingSummaryDataDto = ARAgingSummaryDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Customers aging data',
        type: [ARAgingCustomerDto],
    }),
    __metadata("design:type", Array)
], ARAgingSummaryDataDto.prototype, "customers", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Current total', type: FinancialReportResponse_dto_1.FinancialReportTotalDto }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], ARAgingSummaryDataDto.prototype, "current", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Aging totals', type: [ARAgingPeriodTotalDto] }),
    __metadata("design:type", Array)
], ARAgingSummaryDataDto.prototype, "aging", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Grand total', type: FinancialReportResponse_dto_1.FinancialReportTotalDto }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], ARAgingSummaryDataDto.prototype, "total", void 0);
class ARAgingSummaryMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.ARAgingSummaryMetaDto = ARAgingSummaryMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted as-of date' }),
    __metadata("design:type", String)
], ARAgingSummaryMetaDto.prototype, "formattedAsDate", void 0);
class ARAgingSummaryQueryResponseDto {
}
exports.ARAgingSummaryQueryResponseDto = ARAgingSummaryQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'As-of date' }),
    __metadata("design:type", String)
], ARAgingSummaryQueryResponseDto.prototype, "asDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Aging days before', type: Number }),
    __metadata("design:type", Number)
], ARAgingSummaryQueryResponseDto.prototype, "agingDaysBefore", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Number of aging periods', type: Number }),
    __metadata("design:type", Number)
], ARAgingSummaryQueryResponseDto.prototype, "agingPeriods", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], ARAgingSummaryQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Customer IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], ARAgingSummaryQueryResponseDto.prototype, "customersIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Branch IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], ARAgingSummaryQueryResponseDto.prototype, "branchesIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude zero balance accounts' }),
    __metadata("design:type", Boolean)
], ARAgingSummaryQueryResponseDto.prototype, "noneZero", void 0);
class ARAgingSummaryResponseDto {
}
exports.ARAgingSummaryResponseDto = ARAgingSummaryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: ARAgingSummaryQueryResponseDto,
    }),
    __metadata("design:type", ARAgingSummaryQueryResponseDto)
], ARAgingSummaryResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Aging columns definitions',
        type: [ARAgingPeriodDto],
    }),
    __metadata("design:type", Array)
], ARAgingSummaryResponseDto.prototype, "columns", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Aging summary data',
        type: ARAgingSummaryDataDto,
    }),
    __metadata("design:type", ARAgingSummaryDataDto)
], ARAgingSummaryResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: ARAgingSummaryMetaDto }),
    __metadata("design:type", ARAgingSummaryMetaDto)
], ARAgingSummaryResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "ARAgingSummaryTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "ARAgingSummaryTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class ARAgingSummaryTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.ARAgingSummaryTableColumnDto = ARAgingSummaryTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.AGING_SUMMARY_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], ARAgingSummaryTableColumnDto.prototype, "key", void 0);
class ARAgingSummaryTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.ARAgingSummaryTableDataDto = ARAgingSummaryTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [ARAgingSummaryTableColumnDto],
    }),
    __metadata("design:type", Array)
], ARAgingSummaryTableDataDto.prototype, "columns", void 0);
class ARAgingSummaryTableResponseDto {
}
exports.ARAgingSummaryTableResponseDto = ARAgingSummaryTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => ARAgingSummaryTableDataDto,
    }),
    __metadata("design:type", ARAgingSummaryTableDataDto)
], ARAgingSummaryTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: ARAgingSummaryQueryResponseDto,
    }),
    __metadata("design:type", ARAgingSummaryQueryResponseDto)
], ARAgingSummaryTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: ARAgingSummaryMetaDto }),
    __metadata("design:type", ARAgingSummaryMetaDto)
], ARAgingSummaryTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=ARAgingSummaryResponse.dto.js.map