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
exports.TransactionsByVendorTableResponseDto = exports.TransactionsByVendorTableDataDto = exports.TransactionsByVendorTableColumnDto = exports.TransactionsByVendorTableRowDto = exports.TransactionsByVendorTableCellDto = exports.TransactionsByVendorResponseDto = exports.TransactionsByVendorQueryResponseDto = exports.TransactionsByVendorMetaDto = exports.VendorWithTransactionsDto = exports.VendorTransactionDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
class VendorTransactionDto {
}
exports.VendorTransactionDto = VendorTransactionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction date' }),
    __metadata("design:type", String)
], VendorTransactionDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date' }),
    __metadata("design:type", String)
], VendorTransactionDto.prototype, "dateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction type' }),
    __metadata("design:type", String)
], VendorTransactionDto.prototype, "transactionType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction number' }),
    __metadata("design:type", String)
], VendorTransactionDto.prototype, "transactionNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Reference type' }),
    __metadata("design:type", String)
], VendorTransactionDto.prototype, "referenceType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Reference ID', type: Number }),
    __metadata("design:type", Number)
], VendorTransactionDto.prototype, "referenceId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Transaction description' }),
    __metadata("design:type", String)
], VendorTransactionDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Transaction amount',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], VendorTransactionDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Running balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], VendorTransactionDto.prototype, "runningBalance", void 0);
class VendorWithTransactionsDto {
}
exports.VendorWithTransactionsDto = VendorWithTransactionsDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendor ID', type: Number }),
    __metadata("design:type", Number)
], VendorWithTransactionsDto.prototype, "vendorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendor name' }),
    __metadata("design:type", String)
], VendorWithTransactionsDto.prototype, "vendorName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Opening balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], VendorWithTransactionsDto.prototype, "openingBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vendor transactions',
        type: [VendorTransactionDto],
    }),
    __metadata("design:type", Array)
], VendorWithTransactionsDto.prototype, "transactions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Closing balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], VendorWithTransactionsDto.prototype, "closingBalance", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Total debit',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], VendorWithTransactionsDto.prototype, "totalDebit", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Total credit',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], VendorWithTransactionsDto.prototype, "totalCredit", void 0);
class TransactionsByVendorMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.TransactionsByVendorMetaDto = TransactionsByVendorMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted from date' }),
    __metadata("design:type", String)
], TransactionsByVendorMetaDto.prototype, "formattedFromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted to date' }),
    __metadata("design:type", String)
], TransactionsByVendorMetaDto.prototype, "formattedToDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], TransactionsByVendorMetaDto.prototype, "formattedDateRange", void 0);
class TransactionsByVendorQueryResponseDto {
}
exports.TransactionsByVendorQueryResponseDto = TransactionsByVendorQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    __metadata("design:type", String)
], TransactionsByVendorQueryResponseDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date' }),
    __metadata("design:type", String)
], TransactionsByVendorQueryResponseDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], TransactionsByVendorQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendor IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], TransactionsByVendorQueryResponseDto.prototype, "vendorsIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude zero balance vendors' }),
    __metadata("design:type", Boolean)
], TransactionsByVendorQueryResponseDto.prototype, "noneZero", void 0);
class TransactionsByVendorResponseDto {
}
exports.TransactionsByVendorResponseDto = TransactionsByVendorResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: TransactionsByVendorQueryResponseDto,
    }),
    __metadata("design:type", TransactionsByVendorQueryResponseDto)
], TransactionsByVendorResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vendors with transactions',
        type: [VendorWithTransactionsDto],
    }),
    __metadata("design:type", Array)
], TransactionsByVendorResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: TransactionsByVendorMetaDto,
    }),
    __metadata("design:type", TransactionsByVendorMetaDto)
], TransactionsByVendorResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "TransactionsByVendorTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "TransactionsByVendorTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
Object.defineProperty(exports, "TransactionsByVendorTableColumnDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableColumnDto; } });
Object.defineProperty(exports, "TransactionsByVendorTableDataDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableDataDto; } });
class TransactionsByVendorTableResponseDto {
}
exports.TransactionsByVendorTableResponseDto = TransactionsByVendorTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => FinancialReportResponse_dto_1.FinancialTableDataDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialTableDataDto)
], TransactionsByVendorTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: TransactionsByVendorQueryResponseDto,
    }),
    __metadata("design:type", TransactionsByVendorQueryResponseDto)
], TransactionsByVendorTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: TransactionsByVendorMetaDto,
    }),
    __metadata("design:type", TransactionsByVendorMetaDto)
], TransactionsByVendorTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=TransactionsByVendorResponse.dto.js.map