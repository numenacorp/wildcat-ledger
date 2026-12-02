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
exports.GeneralLedgerTableResponseDto = exports.GeneralLedgerTableDataDto = exports.GeneralLedgerTableColumnDto = exports.GeneralLedgerTableRowDto = exports.GeneralLedgerTableCellDto = exports.GeneralLedgerResponseDto = exports.GeneralLedgerQueryResponseDto = exports.GeneralLedgerMetaDto = exports.GeneralLedgerAccountDto = exports.GeneralLedgerTransactionDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
class GeneralLedgerTransactionDto {
}
exports.GeneralLedgerTransactionDto = GeneralLedgerTransactionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction date' }),
    __metadata("design:type", String)
], GeneralLedgerTransactionDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date' }),
    __metadata("design:type", String)
], GeneralLedgerTransactionDto.prototype, "dateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Reference type' }),
    __metadata("design:type", String)
], GeneralLedgerTransactionDto.prototype, "referenceType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Reference ID', type: Number }),
    __metadata("design:type", Number)
], GeneralLedgerTransactionDto.prototype, "referenceId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Transaction number' }),
    __metadata("design:type", String)
], GeneralLedgerTransactionDto.prototype, "transactionNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted transaction type' }),
    __metadata("design:type", String)
], GeneralLedgerTransactionDto.prototype, "transactionTypeFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Contact name' }),
    __metadata("design:type", String)
], GeneralLedgerTransactionDto.prototype, "contactName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Contact type' }),
    __metadata("design:type", String)
], GeneralLedgerTransactionDto.prototype, "contactType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction type' }),
    __metadata("design:type", String)
], GeneralLedgerTransactionDto.prototype, "transactionType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction index', type: Number }),
    __metadata("design:type", Number)
], GeneralLedgerTransactionDto.prototype, "index", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Transaction note' }),
    __metadata("design:type", String)
], GeneralLedgerTransactionDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Credit amount', type: Number }),
    __metadata("design:type", Number)
], GeneralLedgerTransactionDto.prototype, "credit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Debit amount', type: Number }),
    __metadata("design:type", Number)
], GeneralLedgerTransactionDto.prototype, "debit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction amount', type: Number }),
    __metadata("design:type", Number)
], GeneralLedgerTransactionDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Running balance', type: Number }),
    __metadata("design:type", Number)
], GeneralLedgerTransactionDto.prototype, "runningBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted amount' }),
    __metadata("design:type", String)
], GeneralLedgerTransactionDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted credit' }),
    __metadata("design:type", String)
], GeneralLedgerTransactionDto.prototype, "formattedCredit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted debit' }),
    __metadata("design:type", String)
], GeneralLedgerTransactionDto.prototype, "formattedDebit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted running balance' }),
    __metadata("design:type", String)
], GeneralLedgerTransactionDto.prototype, "formattedRunningBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Currency code' }),
    __metadata("design:type", String)
], GeneralLedgerTransactionDto.prototype, "currencyCode", void 0);
class GeneralLedgerAccountDto {
}
exports.GeneralLedgerAccountDto = GeneralLedgerAccountDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account ID', type: Number }),
    __metadata("design:type", Number)
], GeneralLedgerAccountDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account name' }),
    __metadata("design:type", String)
], GeneralLedgerAccountDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account code' }),
    __metadata("design:type", String)
], GeneralLedgerAccountDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account index', type: Number }),
    __metadata("design:type", Number)
], GeneralLedgerAccountDto.prototype, "index", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Parent account ID', type: Number }),
    __metadata("design:type", Number)
], GeneralLedgerAccountDto.prototype, "parentAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Opening balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], GeneralLedgerAccountDto.prototype, "openingBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Account transactions',
        type: [GeneralLedgerTransactionDto],
    }),
    __metadata("design:type", Array)
], GeneralLedgerAccountDto.prototype, "transactions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Closing balance',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], GeneralLedgerAccountDto.prototype, "closingBalance", void 0);
class GeneralLedgerMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.GeneralLedgerMetaDto = GeneralLedgerMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted from date' }),
    __metadata("design:type", String)
], GeneralLedgerMetaDto.prototype, "formattedFromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted to date' }),
    __metadata("design:type", String)
], GeneralLedgerMetaDto.prototype, "formattedToDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], GeneralLedgerMetaDto.prototype, "formattedDateRange", void 0);
class GeneralLedgerQueryResponseDto {
}
exports.GeneralLedgerQueryResponseDto = GeneralLedgerQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    __metadata("design:type", String)
], GeneralLedgerQueryResponseDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date' }),
    __metadata("design:type", String)
], GeneralLedgerQueryResponseDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Accounting basis', enum: AccountingBasis_1.AccountingBasis }),
    __metadata("design:type", String)
], GeneralLedgerQueryResponseDto.prototype, "basis", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], GeneralLedgerQueryResponseDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exclude zero balance accounts' }),
    __metadata("design:type", Boolean)
], GeneralLedgerQueryResponseDto.prototype, "noneZero", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], GeneralLedgerQueryResponseDto.prototype, "accountsIds", void 0);
class GeneralLedgerResponseDto {
}
exports.GeneralLedgerResponseDto = GeneralLedgerResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: GeneralLedgerQueryResponseDto,
    }),
    __metadata("design:type", GeneralLedgerQueryResponseDto)
], GeneralLedgerResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'General ledger data',
        type: [GeneralLedgerAccountDto],
    }),
    __metadata("design:type", Array)
], GeneralLedgerResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: GeneralLedgerMetaDto }),
    __metadata("design:type", GeneralLedgerMetaDto)
], GeneralLedgerResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "GeneralLedgerTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "GeneralLedgerTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class GeneralLedgerTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.GeneralLedgerTableColumnDto = GeneralLedgerTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.GENERAL_LEDGER_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], GeneralLedgerTableColumnDto.prototype, "key", void 0);
class GeneralLedgerTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.GeneralLedgerTableDataDto = GeneralLedgerTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [GeneralLedgerTableColumnDto],
    }),
    __metadata("design:type", Array)
], GeneralLedgerTableDataDto.prototype, "columns", void 0);
class GeneralLedgerTableResponseDto {
}
exports.GeneralLedgerTableResponseDto = GeneralLedgerTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => GeneralLedgerTableDataDto,
    }),
    __metadata("design:type", GeneralLedgerTableDataDto)
], GeneralLedgerTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: GeneralLedgerQueryResponseDto,
    }),
    __metadata("design:type", GeneralLedgerQueryResponseDto)
], GeneralLedgerTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: GeneralLedgerMetaDto }),
    __metadata("design:type", GeneralLedgerMetaDto)
], GeneralLedgerTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=GeneralLedgerResponse.dto.js.map