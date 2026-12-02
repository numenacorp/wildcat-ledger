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
exports.VendorBalanceSummaryTableResponseDto = exports.VendorBalanceSummaryTableDataDto = exports.VendorBalanceSummaryTableColumnDto = exports.VendorBalanceSummaryTableRowDto = exports.VendorBalanceSummaryTableCellDto = exports.VendorBalanceSummaryResponseDto = exports.VendorBalanceSummaryQueryResponseDto = exports.VendorBalanceSummaryMetaDto = exports.VendorBalanceDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class VendorBalanceDto {
}
exports.VendorBalanceDto = VendorBalanceDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendor ID', type: Number }),
    __metadata("design:type", Number)
], VendorBalanceDto.prototype, "vendorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendor name' }),
    __metadata("design:type", String)
], VendorBalanceDto.prototype, "vendorName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Opening balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], VendorBalanceDto.prototype, "openingBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Closing balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], VendorBalanceDto.prototype, "closingBalance", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Total debit',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], VendorBalanceDto.prototype, "totalDebit", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Total credit',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], VendorBalanceDto.prototype, "totalCredit", void 0);
class VendorBalanceSummaryMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.VendorBalanceSummaryMetaDto = VendorBalanceSummaryMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted as-of date' }),
    __metadata("design:type", String)
], VendorBalanceSummaryMetaDto.prototype, "formattedAsDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], VendorBalanceSummaryMetaDto.prototype, "formattedDateRange", void 0);
class VendorBalanceSummaryQueryResponseDto {
}
exports.VendorBalanceSummaryQueryResponseDto = VendorBalanceSummaryQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'As-of date' }),
    __metadata("design:type", String)
], VendorBalanceSummaryQueryResponseDto.prototype, "asDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], VendorBalanceSummaryQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendor IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], VendorBalanceSummaryQueryResponseDto.prototype, "vendorsIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude zero balance vendors' }),
    __metadata("design:type", Boolean)
], VendorBalanceSummaryQueryResponseDto.prototype, "noneZero", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude inactive vendors' }),
    __metadata("design:type", Boolean)
], VendorBalanceSummaryQueryResponseDto.prototype, "noneInactive", void 0);
class VendorBalanceSummaryResponseDto {
}
exports.VendorBalanceSummaryResponseDto = VendorBalanceSummaryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: VendorBalanceSummaryQueryResponseDto,
    }),
    __metadata("design:type", VendorBalanceSummaryQueryResponseDto)
], VendorBalanceSummaryResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendor balances', type: [VendorBalanceDto] }),
    __metadata("design:type", Array)
], VendorBalanceSummaryResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: VendorBalanceSummaryMetaDto,
    }),
    __metadata("design:type", VendorBalanceSummaryMetaDto)
], VendorBalanceSummaryResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "VendorBalanceSummaryTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "VendorBalanceSummaryTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class VendorBalanceSummaryTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.VendorBalanceSummaryTableColumnDto = VendorBalanceSummaryTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.CONTACT_BALANCE_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], VendorBalanceSummaryTableColumnDto.prototype, "key", void 0);
class VendorBalanceSummaryTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.VendorBalanceSummaryTableDataDto = VendorBalanceSummaryTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [VendorBalanceSummaryTableColumnDto],
    }),
    __metadata("design:type", Array)
], VendorBalanceSummaryTableDataDto.prototype, "columns", void 0);
class VendorBalanceSummaryTableResponseDto {
}
exports.VendorBalanceSummaryTableResponseDto = VendorBalanceSummaryTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => VendorBalanceSummaryTableDataDto,
    }),
    __metadata("design:type", VendorBalanceSummaryTableDataDto)
], VendorBalanceSummaryTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: VendorBalanceSummaryQueryResponseDto,
    }),
    __metadata("design:type", VendorBalanceSummaryQueryResponseDto)
], VendorBalanceSummaryTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: VendorBalanceSummaryMetaDto,
    }),
    __metadata("design:type", VendorBalanceSummaryMetaDto)
], VendorBalanceSummaryTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=VendorBalanceSummaryResponse.dto.js.map