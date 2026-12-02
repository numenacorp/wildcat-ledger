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
exports.BillPaymentPageEntryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class BillPaymentPageEntryDto {
}
exports.BillPaymentPageEntryDto = BillPaymentPageEntryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The bill ID', example: 1 }),
    __metadata("design:type", Number)
], BillPaymentPageEntryDto.prototype, "billId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The entry type', example: 'invoice' }),
    __metadata("design:type", String)
], BillPaymentPageEntryDto.prototype, "entryType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The bill number', example: 'BILL-001' }),
    __metadata("design:type", String)
], BillPaymentPageEntryDto.prototype, "billNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The total bill amount', example: 2000 }),
    __metadata("design:type", Number)
], BillPaymentPageEntryDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The outstanding due amount', example: 1500 }),
    __metadata("design:type", Number)
], BillPaymentPageEntryDto.prototype, "dueAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The total payment amount applied',
        example: 500,
    }),
    __metadata("design:type", Number)
], BillPaymentPageEntryDto.prototype, "totalPaymentAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payment amount for this entry',
        example: 500,
    }),
    __metadata("design:type", Number)
], BillPaymentPageEntryDto.prototype, "paymentAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The currency code', example: 'USD' }),
    __metadata("design:type", String)
], BillPaymentPageEntryDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The bill date', example: '2024-03-15' }),
    __metadata("design:type", String)
], BillPaymentPageEntryDto.prototype, "date", void 0);
//# sourceMappingURL=BillPaymentPageEntry.dto.js.map