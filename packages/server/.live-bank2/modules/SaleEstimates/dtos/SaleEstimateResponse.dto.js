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
exports.SaleEstimateResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const ItemEntry_dto_1 = require("../../TransactionItemEntry/dto/ItemEntry.dto");
const Attachment_dto_1 = require("../../Attachments/dtos/Attachment.dto");
const CustomerResponse_dto_1 = require("../../Customers/dtos/CustomerResponse.dto");
class SaleEstimateResponseDto {
}
exports.SaleEstimateResponseDto = SaleEstimateResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique identifier of the sale estimate',
        example: 1,
    }),
    __metadata("design:type", Number)
], SaleEstimateResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique identifier of the customer', example: 1 }),
    __metadata("design:type", Number)
], SaleEstimateResponseDto.prototype, "customerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Date of the estimate', example: '2024-01-01' }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "estimateDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Expiration date of the estimate',
        example: '2024-01-31',
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "expirationDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Reference number of the estimate',
        example: 'EST-2024-001',
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "reference", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Estimate number', example: 'EST-2024-001' }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "estimateNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Note for the estimate',
        example: 'This is a note.',
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Terms and conditions for the estimate',
        example: 'Payment due in 30 days.',
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "termsConditions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Email to send the estimate to',
        example: 'customer@email.com',
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "sendToEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Exchange rate used for the estimate',
        example: 1,
    }),
    __metadata("design:type", Number)
], SaleEstimateResponseDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Amount of the estimate', example: 1000 }),
    __metadata("design:type", Number)
], SaleEstimateResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Currency code', example: 'USD' }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Delivered at date',
        example: '2024-01-05',
        required: false,
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "deliveredAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Approved at date',
        example: '2024-01-10',
        required: false,
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "approvedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Rejected at date',
        example: '2024-01-15',
        required: false,
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "rejectedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User ID who created the estimate', example: 42 }),
    __metadata("design:type", Number)
], SaleEstimateResponseDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Converted to invoice ID',
        example: 100,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleEstimateResponseDto.prototype, "convertedToInvoiceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Converted to invoice at date',
        example: '2024-02-01',
        required: false,
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "convertedToInvoiceAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Created at date',
        example: '2024-01-01',
        required: false,
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Updated at date',
        example: '2024-01-10',
        required: false,
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Branch ID', example: 2, required: false }),
    __metadata("design:type", Number)
], SaleEstimateResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Warehouse ID', example: 3, required: false }),
    __metadata("design:type", Number)
], SaleEstimateResponseDto.prototype, "warehouseId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Discount value', example: 100 }),
    __metadata("design:type", Number)
], SaleEstimateResponseDto.prototype, "discount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Discount type', example: 'amount' }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "discountType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Adjustment value', example: 50 }),
    __metadata("design:type", Number)
], SaleEstimateResponseDto.prototype, "adjustment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted subtotal of the estimate',
        example: '1,000.00',
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "formattedSubtotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted total amount of the estimate',
        example: '1,200.00',
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted estimate date',
        example: '2024-01-01',
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "formattedEstimateDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted expiration date',
        example: '2024-01-31',
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "formattedExpirationDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted delivered at date',
        example: '2024-01-05',
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "formattedDeliveredAtDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted approved at date',
        example: '2024-01-10',
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "formattedApprovedAtDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted rejected at date',
        example: '2024-01-15',
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "formattedRejectedAtDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted discount amount', example: '100.00' }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "discountAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted discount percentage', example: '10%' }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "discountPercentageFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted adjustment amount', example: '50.00' }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "adjustmentFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted total', example: '1,150.00' }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "totalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted total in local currency',
        example: '1,200.00',
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "totalLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted created at date',
        example: '2024-01-01',
    }),
    __metadata("design:type", String)
], SaleEstimateResponseDto.prototype, "formattedCreatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Entries of the sale estimate',
        type: [ItemEntry_dto_1.ItemEntryDto],
    }),
    (0, class_transformer_1.Type)(() => ItemEntry_dto_1.ItemEntryDto),
    __metadata("design:type", Array)
], SaleEstimateResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Attachments of the sale estimate',
        type: [Attachment_dto_1.AttachmentLinkDto],
    }),
    (0, class_transformer_1.Type)(() => Attachment_dto_1.AttachmentLinkDto),
    __metadata("design:type", Array)
], SaleEstimateResponseDto.prototype, "attachments", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The customer of the estimate',
        type: () => CustomerResponse_dto_1.CustomerResponseDto,
    }),
    (0, class_transformer_1.Type)(() => CustomerResponse_dto_1.CustomerResponseDto),
    __metadata("design:type", CustomerResponse_dto_1.CustomerResponseDto)
], SaleEstimateResponseDto.prototype, "customer", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the estimate is approved',
        example: false,
    }),
    __metadata("design:type", Boolean)
], SaleEstimateResponseDto.prototype, "isApproved", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the estimate is rejected',
        example: false,
    }),
    __metadata("design:type", Boolean)
], SaleEstimateResponseDto.prototype, "isRejected", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the estimate is expired',
        example: false,
    }),
    __metadata("design:type", Boolean)
], SaleEstimateResponseDto.prototype, "isExpired", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the estimate is delivered',
        example: false,
    }),
    __metadata("design:type", Boolean)
], SaleEstimateResponseDto.prototype, "isDelivered", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the estimate is converted to invoice',
        example: false,
    }),
    __metadata("design:type", Boolean)
], SaleEstimateResponseDto.prototype, "isConvertedToInvoice", void 0);
//# sourceMappingURL=SaleEstimateResponse.dto.js.map