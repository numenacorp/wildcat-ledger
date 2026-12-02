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
exports.GetMatchedTransactionsResponseDto = exports.MatchedTransactionItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class MatchedTransactionItemDto {
}
exports.MatchedTransactionItemDto = MatchedTransactionItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction amount', example: 100.5 }),
    __metadata("design:type", Number)
], MatchedTransactionItemDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted amount', example: '$100.50' }),
    __metadata("design:type", String)
], MatchedTransactionItemDto.prototype, "amountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction date', example: '2024-01-15' }),
    __metadata("design:type", String)
], MatchedTransactionItemDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date', example: 'Jan 15, 2024' }),
    __metadata("design:type", String)
], MatchedTransactionItemDto.prototype, "dateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Reference number', example: 'REF-001' }),
    __metadata("design:type", String)
], MatchedTransactionItemDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction number', example: 'TXN-001' }),
    __metadata("design:type", String)
], MatchedTransactionItemDto.prototype, "transactionNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction ID', example: 1 }),
    __metadata("design:type", Number)
], MatchedTransactionItemDto.prototype, "transactionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Transaction type', example: 'SaleInvoice' }),
    __metadata("design:type", String)
], MatchedTransactionItemDto.prototype, "transactionType", void 0);
class GetMatchedTransactionsResponseDto {
}
exports.GetMatchedTransactionsResponseDto = GetMatchedTransactionsResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Perfect matches (amount and date match)',
        type: [MatchedTransactionItemDto],
    }),
    __metadata("design:type", Array)
], GetMatchedTransactionsResponseDto.prototype, "perfectMatches", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Possible matches (candidates)',
        type: [MatchedTransactionItemDto],
    }),
    __metadata("design:type", Array)
], GetMatchedTransactionsResponseDto.prototype, "possibleMatches", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total pending amount', example: 500 }),
    __metadata("design:type", Number)
], GetMatchedTransactionsResponseDto.prototype, "totalPending", void 0);
//# sourceMappingURL=GetMatchedTransactionsResponse.dto.js.map