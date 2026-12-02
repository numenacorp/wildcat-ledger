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
exports.BillLandedCostTransactionDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class BillLandedCostTransactionDto {
}
exports.BillLandedCostTransactionDto = BillLandedCostTransactionDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the landed cost transaction',
        example: 1,
    }),
    __metadata("design:type", Number)
], BillLandedCostTransactionDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The bill id the landed cost is allocated to',
        example: 10,
        required: false,
    }),
    __metadata("design:type", Number)
], BillLandedCostTransactionDto.prototype, "billId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The id of the source transaction the cost was allocated from',
        example: 5,
        required: false,
    }),
    __metadata("design:type", Number)
], BillLandedCostTransactionDto.prototype, "fromTransactionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The type of the source transaction (Bill or Expense)',
        example: 'Expense',
        required: false,
    }),
    __metadata("design:type", String)
], BillLandedCostTransactionDto.prototype, "fromTransactionType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The entry id of the source transaction',
        example: 2,
        required: false,
    }),
    __metadata("design:type", Number)
], BillLandedCostTransactionDto.prototype, "fromTransactionEntryId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The allocation method used to distribute the cost',
        example: 'quantity',
        required: false,
    }),
    __metadata("design:type", String)
], BillLandedCostTransactionDto.prototype, "allocationMethod", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The translated label of the allocation method',
        example: 'Quantity',
        required: false,
    }),
    __metadata("design:type", String)
], BillLandedCostTransactionDto.prototype, "allocationMethodFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The cost account id the landed cost is posted to',
        example: 1020,
        required: false,
    }),
    __metadata("design:type", Number)
], BillLandedCostTransactionDto.prototype, "costAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The description of the landed cost transaction',
        example: 'Freight charges',
        required: false,
    }),
    __metadata("design:type", String)
], BillLandedCostTransactionDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The allocated landed cost amount',
        example: 150,
        required: false,
    }),
    __metadata("design:type", Number)
], BillLandedCostTransactionDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The allocated landed cost amount in the base currency',
        example: 150,
        required: false,
    }),
    __metadata("design:type", Number)
], BillLandedCostTransactionDto.prototype, "localAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The currency code of the landed cost transaction',
        example: 'USD',
        required: false,
    }),
    __metadata("design:type", String)
], BillLandedCostTransactionDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The exchange rate applied to the amount',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], BillLandedCostTransactionDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The resolved name of the source item or expense account',
        example: 'Widget A',
        required: false,
    }),
    __metadata("design:type", String)
], BillLandedCostTransactionDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted allocated amount',
        example: '$150.00',
        required: false,
    }),
    __metadata("design:type", String)
], BillLandedCostTransactionDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted allocated amount in the base currency',
        example: '$150.00',
        required: false,
    }),
    __metadata("design:type", String)
], BillLandedCostTransactionDto.prototype, "formattedLocalAmount", void 0);
//# sourceMappingURL=BillLandedCostTransaction.dto.js.map