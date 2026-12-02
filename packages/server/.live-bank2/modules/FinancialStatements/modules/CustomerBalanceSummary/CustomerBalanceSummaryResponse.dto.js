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
exports.CustomerBalanceSummaryTableResponseDto = exports.CustomerBalanceSummaryTableDataDto = exports.CustomerBalanceSummaryTableColumnDto = exports.CustomerBalanceSummaryTableRowDto = exports.CustomerBalanceSummaryTableCellDto = exports.CustomerBalanceSummaryResponseDto = exports.CustomerBalanceSummaryQueryResponseDto = exports.CustomerBalanceSummaryMetaDto = exports.CustomerBalanceDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class CustomerBalanceDto {
}
exports.CustomerBalanceDto = CustomerBalanceDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Customer ID', type: Number }),
    __metadata("design:type", Number)
], CustomerBalanceDto.prototype, "customerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Customer name' }),
    __metadata("design:type", String)
], CustomerBalanceDto.prototype, "customerName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Opening balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], CustomerBalanceDto.prototype, "openingBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Closing balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], CustomerBalanceDto.prototype, "closingBalance", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Total debit',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], CustomerBalanceDto.prototype, "totalDebit", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Total credit',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], CustomerBalanceDto.prototype, "totalCredit", void 0);
class CustomerBalanceSummaryMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.CustomerBalanceSummaryMetaDto = CustomerBalanceSummaryMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted as-of date' }),
    __metadata("design:type", String)
], CustomerBalanceSummaryMetaDto.prototype, "formattedAsDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], CustomerBalanceSummaryMetaDto.prototype, "formattedDateRange", void 0);
class CustomerBalanceSummaryQueryResponseDto {
}
exports.CustomerBalanceSummaryQueryResponseDto = CustomerBalanceSummaryQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'As-of date' }),
    __metadata("design:type", String)
], CustomerBalanceSummaryQueryResponseDto.prototype, "asDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], CustomerBalanceSummaryQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Customer IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], CustomerBalanceSummaryQueryResponseDto.prototype, "customersIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude zero balance customers' }),
    __metadata("design:type", Boolean)
], CustomerBalanceSummaryQueryResponseDto.prototype, "noneZero", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude inactive customers' }),
    __metadata("design:type", Boolean)
], CustomerBalanceSummaryQueryResponseDto.prototype, "noneInactive", void 0);
class CustomerBalanceSummaryResponseDto {
}
exports.CustomerBalanceSummaryResponseDto = CustomerBalanceSummaryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: CustomerBalanceSummaryQueryResponseDto,
    }),
    __metadata("design:type", CustomerBalanceSummaryQueryResponseDto)
], CustomerBalanceSummaryResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Customer balances', type: [CustomerBalanceDto] }),
    __metadata("design:type", Array)
], CustomerBalanceSummaryResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: CustomerBalanceSummaryMetaDto,
    }),
    __metadata("design:type", CustomerBalanceSummaryMetaDto)
], CustomerBalanceSummaryResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "CustomerBalanceSummaryTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "CustomerBalanceSummaryTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class CustomerBalanceSummaryTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.CustomerBalanceSummaryTableColumnDto = CustomerBalanceSummaryTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.CONTACT_BALANCE_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], CustomerBalanceSummaryTableColumnDto.prototype, "key", void 0);
class CustomerBalanceSummaryTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.CustomerBalanceSummaryTableDataDto = CustomerBalanceSummaryTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [CustomerBalanceSummaryTableColumnDto],
    }),
    __metadata("design:type", Array)
], CustomerBalanceSummaryTableDataDto.prototype, "columns", void 0);
class CustomerBalanceSummaryTableResponseDto {
}
exports.CustomerBalanceSummaryTableResponseDto = CustomerBalanceSummaryTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => CustomerBalanceSummaryTableDataDto,
    }),
    __metadata("design:type", CustomerBalanceSummaryTableDataDto)
], CustomerBalanceSummaryTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: CustomerBalanceSummaryQueryResponseDto,
    }),
    __metadata("design:type", CustomerBalanceSummaryQueryResponseDto)
], CustomerBalanceSummaryTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: CustomerBalanceSummaryMetaDto,
    }),
    __metadata("design:type", CustomerBalanceSummaryMetaDto)
], CustomerBalanceSummaryTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=CustomerBalanceSummaryResponse.dto.js.map