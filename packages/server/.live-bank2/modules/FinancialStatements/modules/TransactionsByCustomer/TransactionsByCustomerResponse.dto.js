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
exports.TransactionsByCustomerTableResponseDto = exports.TransactionsByCustomerTableDataDto = exports.TransactionsByCustomerTableColumnDto = exports.TransactionsByCustomerTableRowDto = exports.TransactionsByCustomerTableCellDto = exports.TransactionsByCustomerResponseDto = exports.TransactionsByCustomerQueryResponseDto = exports.TransactionsByCustomerMetaDto = exports.CustomerWithTransactionsDto = exports.CustomerTransactionDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
class CustomerTransactionDto {
}
exports.CustomerTransactionDto = CustomerTransactionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction date' }),
    __metadata("design:type", String)
], CustomerTransactionDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date' }),
    __metadata("design:type", String)
], CustomerTransactionDto.prototype, "dateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction type' }),
    __metadata("design:type", String)
], CustomerTransactionDto.prototype, "transactionType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction number' }),
    __metadata("design:type", String)
], CustomerTransactionDto.prototype, "transactionNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Reference type' }),
    __metadata("design:type", String)
], CustomerTransactionDto.prototype, "referenceType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Reference ID', type: Number }),
    __metadata("design:type", Number)
], CustomerTransactionDto.prototype, "referenceId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Transaction description' }),
    __metadata("design:type", String)
], CustomerTransactionDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Transaction amount',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], CustomerTransactionDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Running balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], CustomerTransactionDto.prototype, "runningBalance", void 0);
class CustomerWithTransactionsDto {
}
exports.CustomerWithTransactionsDto = CustomerWithTransactionsDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Customer ID', type: Number }),
    __metadata("design:type", Number)
], CustomerWithTransactionsDto.prototype, "customerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Customer name' }),
    __metadata("design:type", String)
], CustomerWithTransactionsDto.prototype, "customerName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Opening balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], CustomerWithTransactionsDto.prototype, "openingBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Customer transactions',
        type: [CustomerTransactionDto],
    }),
    __metadata("design:type", Array)
], CustomerWithTransactionsDto.prototype, "transactions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Closing balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], CustomerWithTransactionsDto.prototype, "closingBalance", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Total debit',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], CustomerWithTransactionsDto.prototype, "totalDebit", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Total credit',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], CustomerWithTransactionsDto.prototype, "totalCredit", void 0);
class TransactionsByCustomerMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.TransactionsByCustomerMetaDto = TransactionsByCustomerMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted from date' }),
    __metadata("design:type", String)
], TransactionsByCustomerMetaDto.prototype, "formattedFromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted to date' }),
    __metadata("design:type", String)
], TransactionsByCustomerMetaDto.prototype, "formattedToDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], TransactionsByCustomerMetaDto.prototype, "formattedDateRange", void 0);
class TransactionsByCustomerQueryResponseDto {
}
exports.TransactionsByCustomerQueryResponseDto = TransactionsByCustomerQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    __metadata("design:type", String)
], TransactionsByCustomerQueryResponseDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date' }),
    __metadata("design:type", String)
], TransactionsByCustomerQueryResponseDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], TransactionsByCustomerQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Customer IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], TransactionsByCustomerQueryResponseDto.prototype, "customersIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude zero balance customers' }),
    __metadata("design:type", Boolean)
], TransactionsByCustomerQueryResponseDto.prototype, "noneZero", void 0);
class TransactionsByCustomerResponseDto {
}
exports.TransactionsByCustomerResponseDto = TransactionsByCustomerResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: TransactionsByCustomerQueryResponseDto,
    }),
    __metadata("design:type", TransactionsByCustomerQueryResponseDto)
], TransactionsByCustomerResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Customers with transactions',
        type: [CustomerWithTransactionsDto],
    }),
    __metadata("design:type", Array)
], TransactionsByCustomerResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: TransactionsByCustomerMetaDto,
    }),
    __metadata("design:type", TransactionsByCustomerMetaDto)
], TransactionsByCustomerResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "TransactionsByCustomerTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "TransactionsByCustomerTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
Object.defineProperty(exports, "TransactionsByCustomerTableColumnDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableColumnDto; } });
Object.defineProperty(exports, "TransactionsByCustomerTableDataDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableDataDto; } });
class TransactionsByCustomerTableResponseDto {
}
exports.TransactionsByCustomerTableResponseDto = TransactionsByCustomerTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => FinancialReportResponse_dto_1.FinancialTableDataDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialTableDataDto)
], TransactionsByCustomerTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: TransactionsByCustomerQueryResponseDto,
    }),
    __metadata("design:type", TransactionsByCustomerQueryResponseDto)
], TransactionsByCustomerTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Report metadata',
        type: TransactionsByCustomerMetaDto,
    }),
    __metadata("design:type", TransactionsByCustomerMetaDto)
], TransactionsByCustomerTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=TransactionsByCustomerResponse.dto.js.map