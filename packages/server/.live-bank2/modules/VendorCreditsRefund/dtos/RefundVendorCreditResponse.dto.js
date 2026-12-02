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
exports.RefundVendorCreditResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const AccountResponse_dto_1 = require("../../Accounts/dtos/AccountResponse.dto");
class RefundVendorCreditSummaryDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1001 }),
    __metadata("design:type", Number)
], RefundVendorCreditSummaryDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'VC-0001' }),
    __metadata("design:type", String)
], RefundVendorCreditSummaryDto.prototype, "vendorCreditNumber", void 0);
class RefundVendorCreditResponseDto {
}
exports.RefundVendorCreditResponseDto = RefundVendorCreditResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the refund transaction',
        example: 1,
    }),
    __metadata("design:type", Number)
], RefundVendorCreditResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the vendor credit being refunded',
        example: 1001,
    }),
    __metadata("design:type", Number)
], RefundVendorCreditResponseDto.prototype, "vendorCreditId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The refund amount',
        example: 500,
    }),
    __metadata("design:type", Number)
], RefundVendorCreditResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The currency code',
        example: 'USD',
    }),
    __metadata("design:type", String)
], RefundVendorCreditResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The exchange rate for currency conversion',
        example: 1.0,
    }),
    __metadata("design:type", Number)
], RefundVendorCreditResponseDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The reference number',
        example: 'REF-2024-001',
    }),
    __metadata("design:type", String)
], RefundVendorCreditResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The deposit account ID',
        example: 10,
    }),
    __metadata("design:type", Number)
], RefundVendorCreditResponseDto.prototype, "depositAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'A description of the refund',
        example: 'Refund for overpayment',
        required: false,
    }),
    __metadata("design:type", String)
], RefundVendorCreditResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the branch',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], RefundVendorCreditResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date of the refund',
        example: '2024-03-15',
    }),
    __metadata("design:type", Date)
], RefundVendorCreditResponseDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The deposit account the refund was paid into',
        type: () => AccountResponse_dto_1.AccountResponseDto,
        required: false,
    }),
    (0, class_transformer_1.Type)(() => AccountResponse_dto_1.AccountResponseDto),
    __metadata("design:type", AccountResponse_dto_1.AccountResponseDto)
], RefundVendorCreditResponseDto.prototype, "depositAccount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The vendor credit being refunded',
        type: RefundVendorCreditSummaryDto,
    }),
    __metadata("design:type", RefundVendorCreditSummaryDto)
], RefundVendorCreditResponseDto.prototype, "vendorCredit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted refund amount',
        example: '$500.00',
        required: false,
    }),
    __metadata("design:type", String)
], RefundVendorCreditResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted refund date',
        example: '2024-03-15',
        required: false,
    }),
    __metadata("design:type", String)
], RefundVendorCreditResponseDto.prototype, "formattedDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the refund was created',
        example: '2024-03-15T00:00:00Z',
    }),
    __metadata("design:type", Date)
], RefundVendorCreditResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the refund was last updated',
        example: '2024-03-16T00:00:00Z',
        required: false,
    }),
    __metadata("design:type", Date)
], RefundVendorCreditResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=RefundVendorCreditResponse.dto.js.map