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
exports.VendorCreditAppliedBillResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class VendorCreditAppliedBillResponseDto {
}
exports.VendorCreditAppliedBillResponseDto = VendorCreditAppliedBillResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the applied bill record',
        example: 1,
    }),
    __metadata("design:type", Number)
], VendorCreditAppliedBillResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The amount of the vendor credit applied to the bill',
        example: 500,
    }),
    __metadata("design:type", Number)
], VendorCreditAppliedBillResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the bill the vendor credit was applied to',
        example: 1001,
    }),
    __metadata("design:type", Number)
], VendorCreditAppliedBillResponseDto.prototype, "billId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the vendor credit',
        example: 2001,
    }),
    __metadata("design:type", Number)
], VendorCreditAppliedBillResponseDto.prototype, "vendorCreditId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The vendor credit number',
        example: 'VC-2024-001',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditAppliedBillResponseDto.prototype, "vendorCreditNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The vendor credit date',
        example: '2024-03-15',
        required: false,
    }),
    __metadata("design:type", Date)
], VendorCreditAppliedBillResponseDto.prototype, "vendorCreditDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted vendor credit date',
        example: '2024-03-15',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditAppliedBillResponseDto.prototype, "formattedVendorCreditDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The bill number',
        example: 'BILL-2024-001',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditAppliedBillResponseDto.prototype, "billNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The bill reference number',
        example: 'PO-2024-001',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditAppliedBillResponseDto.prototype, "billReferenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted bill date',
        example: '2024-03-10',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditAppliedBillResponseDto.prototype, "formattedBillDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted applied amount',
        example: '$500.00',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditAppliedBillResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the applied bill record was created',
        example: '2024-03-15T00:00:00Z',
    }),
    __metadata("design:type", Date)
], VendorCreditAppliedBillResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the applied bill record was last updated',
        example: '2024-03-16T00:00:00Z',
        required: false,
    }),
    __metadata("design:type", Date)
], VendorCreditAppliedBillResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=VendorCreditAppliedBillResponse.dto.js.map