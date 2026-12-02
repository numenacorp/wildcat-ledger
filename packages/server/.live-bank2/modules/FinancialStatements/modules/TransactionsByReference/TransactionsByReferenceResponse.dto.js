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
exports.TransactionsByReferenceResponseDto = exports.TransactionByReferenceTransactionDto = exports.TransactionByReferenceDateDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const FinancialReportResponse_dto_1 = require("../../dtos/FinancialReportResponse.dto");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
class TransactionByReferenceDateDto {
}
exports.TransactionByReferenceDateDto = TransactionByReferenceDateDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date string' }),
    __metadata("design:type", String)
], TransactionByReferenceDateDto.prototype, "formattedDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Raw transaction date', type: Date }),
    __metadata("design:type", Date)
], TransactionByReferenceDateDto.prototype, "date", void 0);
class TransactionByReferenceTransactionDto {
}
exports.TransactionByReferenceTransactionDto = TransactionByReferenceTransactionDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Transaction date',
        type: TransactionByReferenceDateDto,
    }),
    __metadata("design:type", TransactionByReferenceDateDto)
], TransactionByReferenceTransactionDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Credit amount',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], TransactionByReferenceTransactionDto.prototype, "credit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Debit amount',
        type: FinancialReportResponse_dto_1.FinancialReportTotalDto,
    }),
    __metadata("design:type", FinancialReportResponse_dto_1.FinancialReportTotalDto)
], TransactionByReferenceTransactionDto.prototype, "debit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Contact type' }),
    __metadata("design:type", String)
], TransactionByReferenceTransactionDto.prototype, "contactType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted contact type' }),
    __metadata("design:type", String)
], TransactionByReferenceTransactionDto.prototype, "formattedContactType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Contact ID', type: Number }),
    __metadata("design:type", Number)
], TransactionByReferenceTransactionDto.prototype, "contactId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Reference type' }),
    __metadata("design:type", String)
], TransactionByReferenceTransactionDto.prototype, "referenceType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted reference type' }),
    __metadata("design:type", String)
], TransactionByReferenceTransactionDto.prototype, "formattedReferenceType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Reference ID', type: Number }),
    __metadata("design:type", Number)
], TransactionByReferenceTransactionDto.prototype, "referenceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account name' }),
    __metadata("design:type", String)
], TransactionByReferenceTransactionDto.prototype, "accountName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account code' }),
    __metadata("design:type", String)
], TransactionByReferenceTransactionDto.prototype, "accountCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account ID', type: Number }),
    __metadata("design:type", Number)
], TransactionByReferenceTransactionDto.prototype, "accountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Accounting basis of the entry; null means general',
        enum: AccountingBasis_1.AccountingBasis,
        nullable: true,
    }),
    __metadata("design:type", String)
], TransactionByReferenceTransactionDto.prototype, "basis", void 0);
class TransactionsByReferenceResponseDto {
}
exports.TransactionsByReferenceResponseDto = TransactionsByReferenceResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Transactions linked to the given reference',
        type: [TransactionByReferenceTransactionDto],
    }),
    __metadata("design:type", Array)
], TransactionsByReferenceResponseDto.prototype, "transactions", void 0);
//# sourceMappingURL=TransactionsByReferenceResponse.dto.js.map