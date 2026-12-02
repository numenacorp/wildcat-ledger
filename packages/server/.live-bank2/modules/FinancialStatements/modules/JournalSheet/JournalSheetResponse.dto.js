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
exports.JournalSheetTableResponseDto = exports.JournalSheetTableDataDto = exports.JournalSheetTableColumnDto = exports.JournalSheetTableRowDto = exports.JournalSheetTableCellDto = exports.JournalSheetResponseDto = exports.JournalSheetQueryResponseDto = exports.JournalSheetMetaDto = exports.JournalTransactionDto = exports.JournalEntryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const tableColumnKeys_1 = require("../../common/constants/tableColumnKeys");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
class JournalEntryDto {
}
exports.JournalEntryDto = JournalEntryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Entry index', type: Number }),
    __metadata("design:type", Number)
], JournalEntryDto.prototype, "index", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Entry note' }),
    __metadata("design:type", String)
], JournalEntryDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Contact name' }),
    __metadata("design:type", String)
], JournalEntryDto.prototype, "contactName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Contact type' }),
    __metadata("design:type", String)
], JournalEntryDto.prototype, "contactType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account name' }),
    __metadata("design:type", String)
], JournalEntryDto.prototype, "accountName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account code' }),
    __metadata("design:type", String)
], JournalEntryDto.prototype, "accountCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Transaction number' }),
    __metadata("design:type", String)
], JournalEntryDto.prototype, "transactionNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted credit' }),
    __metadata("design:type", String)
], JournalEntryDto.prototype, "formattedCredit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted debit' }),
    __metadata("design:type", String)
], JournalEntryDto.prototype, "formattedDebit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Credit amount', type: Number }),
    __metadata("design:type", Number)
], JournalEntryDto.prototype, "credit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Debit amount', type: Number }),
    __metadata("design:type", Number)
], JournalEntryDto.prototype, "debit", void 0);
class JournalTransactionDto {
}
exports.JournalTransactionDto = JournalTransactionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction date' }),
    __metadata("design:type", String)
], JournalTransactionDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date' }),
    __metadata("design:type", String)
], JournalTransactionDto.prototype, "dateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction type' }),
    __metadata("design:type", String)
], JournalTransactionDto.prototype, "transactionType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Reference ID', type: Number }),
    __metadata("design:type", Number)
], JournalTransactionDto.prototype, "referenceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted reference type' }),
    __metadata("design:type", String)
], JournalTransactionDto.prototype, "referenceTypeFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Journal entries', type: [JournalEntryDto] }),
    __metadata("design:type", Array)
], JournalTransactionDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total credit', type: Number }),
    __metadata("design:type", Number)
], JournalTransactionDto.prototype, "credit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total debit', type: Number }),
    __metadata("design:type", Number)
], JournalTransactionDto.prototype, "debit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted total credit' }),
    __metadata("design:type", String)
], JournalTransactionDto.prototype, "formattedCredit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted total debit' }),
    __metadata("design:type", String)
], JournalTransactionDto.prototype, "formattedDebit", void 0);
class JournalSheetMetaDto extends FinancialReportResponse_dto_1.FinancialReportMetaDto {
}
exports.JournalSheetMetaDto = JournalSheetMetaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted from date' }),
    __metadata("design:type", String)
], JournalSheetMetaDto.prototype, "formattedFromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted to date' }),
    __metadata("design:type", String)
], JournalSheetMetaDto.prototype, "formattedToDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date range' }),
    __metadata("design:type", String)
], JournalSheetMetaDto.prototype, "formattedDateRange", void 0);
class JournalSheetQueryResponseDto {
}
exports.JournalSheetQueryResponseDto = JournalSheetQueryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date' }),
    __metadata("design:type", String)
], JournalSheetQueryResponseDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date' }),
    __metadata("design:type", String)
], JournalSheetQueryResponseDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Accounting basis', enum: AccountingBasis_1.AccountingBasis }),
    __metadata("design:type", String)
], JournalSheetQueryResponseDto.prototype, "basis", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'From range' }),
    __metadata("design:type", Number)
], JournalSheetQueryResponseDto.prototype, "fromRange", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'To range' }),
    __metadata("design:type", Number)
], JournalSheetQueryResponseDto.prototype, "toRange", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account IDs to include', type: [Number] }),
    __metadata("design:type", Array)
], JournalSheetQueryResponseDto.prototype, "accountsIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number format settings',
        type: NumberFormatQuery_dto_1.NumberFormatQueryDto,
    }),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], JournalSheetQueryResponseDto.prototype, "numberFormat", void 0);
class JournalSheetResponseDto {
}
exports.JournalSheetResponseDto = JournalSheetResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: JournalSheetQueryResponseDto,
    }),
    __metadata("design:type", JournalSheetQueryResponseDto)
], JournalSheetResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Journal transactions',
        type: [JournalTransactionDto],
    }),
    __metadata("design:type", Array)
], JournalSheetResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: JournalSheetMetaDto }),
    __metadata("design:type", JournalSheetMetaDto)
], JournalSheetResponseDto.prototype, "meta", void 0);
var FinancialReportResponse_dto_2 = require("../../dtos/FinancialReportResponse.dto");
Object.defineProperty(exports, "JournalSheetTableCellDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableCellDto; } });
Object.defineProperty(exports, "JournalSheetTableRowDto", { enumerable: true, get: function () { return FinancialReportResponse_dto_2.FinancialTableRowDto; } });
class JournalSheetTableColumnDto extends FinancialReportResponse_dto_1.FinancialTableColumnDto {
}
exports.JournalSheetTableColumnDto = JournalSheetTableColumnDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Column key',
        enum: Object.values(tableColumnKeys_1.JOURNAL_COLUMN_KEYS),
    }),
    __metadata("design:type", String)
], JournalSheetTableColumnDto.prototype, "key", void 0);
class JournalSheetTableDataDto extends FinancialReportResponse_dto_1.FinancialTableDataDto {
}
exports.JournalSheetTableDataDto = JournalSheetTableDataDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table column definitions',
        type: [JournalSheetTableColumnDto],
    }),
    __metadata("design:type", Array)
], JournalSheetTableDataDto.prototype, "columns", void 0);
class JournalSheetTableResponseDto {
}
exports.JournalSheetTableResponseDto = JournalSheetTableResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Table data structure',
        type: () => JournalSheetTableDataDto,
    }),
    __metadata("design:type", JournalSheetTableDataDto)
], JournalSheetTableResponseDto.prototype, "table", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Query parameters used to generate the report',
        type: JournalSheetQueryResponseDto,
    }),
    __metadata("design:type", JournalSheetQueryResponseDto)
], JournalSheetTableResponseDto.prototype, "query", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Report metadata', type: JournalSheetMetaDto }),
    __metadata("design:type", JournalSheetMetaDto)
], JournalSheetTableResponseDto.prototype, "meta", void 0);
//# sourceMappingURL=JournalSheetResponse.dto.js.map