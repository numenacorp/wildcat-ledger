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
exports.BillPaymentTransactionDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class BillPaymentTransactionDto {
}
exports.BillPaymentTransactionDto = BillPaymentTransactionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The bill ID', example: 1 }),
    __metadata("design:type", Number)
], BillPaymentTransactionDto.prototype, "billId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The bill payment ID', example: 1 }),
    __metadata("design:type", Number)
], BillPaymentTransactionDto.prototype, "billPaymentId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The payment date', example: '2024-03-15' }),
    __metadata("design:type", String)
], BillPaymentTransactionDto.prototype, "paymentDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted payment date',
        example: '15/03/2024',
    }),
    __metadata("design:type", String)
], BillPaymentTransactionDto.prototype, "formattedPaymentDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The payment amount', example: 1000 }),
    __metadata("design:type", Number)
], BillPaymentTransactionDto.prototype, "paymentAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted payment amount',
        example: '$1,000.00',
    }),
    __metadata("design:type", String)
], BillPaymentTransactionDto.prototype, "formattedPaymentAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The currency code', example: 'USD' }),
    __metadata("design:type", String)
], BillPaymentTransactionDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payment reference number',
        example: 'PAY-001',
    }),
    __metadata("design:type", String)
], BillPaymentTransactionDto.prototype, "paymentNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payment reference no.',
        example: 'REF-001',
        nullable: true,
    }),
    __metadata("design:type", String)
], BillPaymentTransactionDto.prototype, "paymentReferenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The bill number', example: 'BILL-001' }),
    __metadata("design:type", String)
], BillPaymentTransactionDto.prototype, "billNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The bill reference no.',
        example: 'REF-002',
        nullable: true,
    }),
    __metadata("design:type", String)
], BillPaymentTransactionDto.prototype, "billReferenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The payment account ID', example: 5 }),
    __metadata("design:type", Number)
], BillPaymentTransactionDto.prototype, "paymentAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payment account name',
        example: 'Accounts Payable',
    }),
    __metadata("design:type", String)
], BillPaymentTransactionDto.prototype, "paymentAccountName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payment account slug',
        example: 'accounts-payable',
    }),
    __metadata("design:type", String)
], BillPaymentTransactionDto.prototype, "paymentAccountSlug", void 0);
//# sourceMappingURL=BillPaymentTransactionResponse.dto.js.map