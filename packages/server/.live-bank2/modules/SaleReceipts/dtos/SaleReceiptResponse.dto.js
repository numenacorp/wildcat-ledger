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
exports.SaleReceiptResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const Discount_1 = require("../../../common/types/Discount");
const ItemEntry_dto_1 = require("../../TransactionItemEntry/dto/ItemEntry.dto");
const Attachment_dto_1 = require("../../Attachments/dtos/Attachment.dto");
const CustomerResponse_dto_1 = require("../../Customers/dtos/CustomerResponse.dto");
const AccountResponse_dto_1 = require("../../Accounts/dtos/AccountResponse.dto");
const BranchResponse_dto_1 = require("../../Branches/dtos/BranchResponse.dto");
const WarehouseResponse_dto_1 = require("../../Warehouses/dtos/WarehouseResponse.dto");
class SaleReceiptResponseDto {
}
exports.SaleReceiptResponseDto = SaleReceiptResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the sale receipt',
        example: 1,
    }),
    __metadata("design:type", Number)
], SaleReceiptResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date of the sale receipt',
        example: '2024-01-01',
    }),
    __metadata("design:type", Date)
], SaleReceiptResponseDto.prototype, "receiptDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The receipt number', example: 'SR-2024-001' }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "receiptNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The reference number',
        example: 'REF-001',
        required: false,
    }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The ID of the customer', example: 1 }),
    __metadata("design:type", Number)
], SaleReceiptResponseDto.prototype, "customerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The customer details',
        type: CustomerResponse_dto_1.CustomerResponseDto,
    }),
    (0, class_transformer_1.Type)(() => CustomerResponse_dto_1.CustomerResponseDto),
    __metadata("design:type", CustomerResponse_dto_1.CustomerResponseDto)
], SaleReceiptResponseDto.prototype, "customer", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The ID of the deposit account', example: 1 }),
    __metadata("design:type", Number)
], SaleReceiptResponseDto.prototype, "depositAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The deposit account details',
        type: AccountResponse_dto_1.AccountResponseDto,
    }),
    (0, class_transformer_1.Type)(() => AccountResponse_dto_1.AccountResponseDto),
    __metadata("design:type", AccountResponse_dto_1.AccountResponseDto)
], SaleReceiptResponseDto.prototype, "depositAccount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The exchange rate for currency conversion',
        example: 1.0,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleReceiptResponseDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The currency code',
        example: 'USD',
        required: false,
    }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The message on the receipt',
        example: 'Thank you for your payment',
        required: false,
    }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "receiptMessage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The statement on the receipt',
        example: 'Paid in full',
        required: false,
    }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "statement", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the sale receipt is closed',
        example: false,
    }),
    __metadata("design:type", Boolean)
], SaleReceiptResponseDto.prototype, "isClosed", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the sale receipt is draft',
        example: false,
        required: false,
    }),
    __metadata("design:type", Boolean)
], SaleReceiptResponseDto.prototype, "isDraft", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the receipt was closed',
        example: '2024-01-02',
        required: false,
    }),
    __metadata("design:type", Object)
], SaleReceiptResponseDto.prototype, "closedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the warehouse',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleReceiptResponseDto.prototype, "warehouseId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The warehouse details',
        type: WarehouseResponse_dto_1.WarehouseResponseDto,
        required: false,
    }),
    (0, class_transformer_1.Type)(() => WarehouseResponse_dto_1.WarehouseResponseDto),
    __metadata("design:type", WarehouseResponse_dto_1.WarehouseResponseDto)
], SaleReceiptResponseDto.prototype, "warehouse", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the branch',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleReceiptResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The branch details',
        type: BranchResponse_dto_1.BranchResponseDto,
        required: false,
    }),
    (0, class_transformer_1.Type)(() => BranchResponse_dto_1.BranchResponseDto),
    __metadata("design:type", BranchResponse_dto_1.BranchResponseDto)
], SaleReceiptResponseDto.prototype, "branch", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The entries of the sale receipt',
        type: [ItemEntry_dto_1.ItemEntryDto],
    }),
    (0, class_transformer_1.Type)(() => ItemEntry_dto_1.ItemEntryDto),
    __metadata("design:type", Array)
], SaleReceiptResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The attachments of the sale receipt',
        type: [Attachment_dto_1.AttachmentLinkDto],
        required: false,
    }),
    (0, class_transformer_1.Type)(() => Attachment_dto_1.AttachmentLinkDto),
    __metadata("design:type", Array)
], SaleReceiptResponseDto.prototype, "attachments", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The discount value',
        example: 100,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleReceiptResponseDto.prototype, "discount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The type of discount (percentage or fixed)',
        enum: Discount_1.DiscountType,
        example: Discount_1.DiscountType.Percentage,
        required: false,
    }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "discountType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The adjustment amount',
        example: 50,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleReceiptResponseDto.prototype, "adjustment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The subtotal amount before discount and adjustments',
        example: 900,
    }),
    __metadata("design:type", Number)
], SaleReceiptResponseDto.prototype, "subtotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The subtotal in local currency', example: 900 }),
    __metadata("design:type", Number)
], SaleReceiptResponseDto.prototype, "subtotalLocal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted subtotal', example: '900.00' }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "subtotalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted subtotal in local currency',
        example: '900.00',
    }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "subtotalLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The total amount after discount and adjustments',
        example: 1000,
    }),
    __metadata("design:type", Number)
], SaleReceiptResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The total in local currency', example: 1000 }),
    __metadata("design:type", Number)
], SaleReceiptResponseDto.prototype, "totalLocal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted total', example: '1,000.00' }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "totalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted total in local currency',
        example: '1,000.00',
    }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "totalLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted amount', example: '1,000.00' }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted receipt date',
        example: '2024-01-01',
    }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "formattedReceiptDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted closed at date',
        example: '2024-01-02',
    }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "formattedClosedAtDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted created at date',
        example: '2024-01-01',
    }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "formattedCreatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted discount amount',
        example: '100.00',
    }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "discountAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The discount amount computed from the discount type',
        example: 100,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleReceiptResponseDto.prototype, "discountAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted paid amount',
        example: '1,000.00',
        required: false,
    }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "paidFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted discount percentage',
        example: '10%',
    }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "discountPercentageFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted adjustment amount',
        example: '50.00',
    }),
    __metadata("design:type", String)
], SaleReceiptResponseDto.prototype, "adjustmentFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the receipt was created',
        example: '2024-01-01T00:00:00Z',
    }),
    __metadata("design:type", Date)
], SaleReceiptResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the receipt was last updated',
        example: '2024-01-02T00:00:00Z',
        required: false,
    }),
    __metadata("design:type", Date)
], SaleReceiptResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=SaleReceiptResponse.dto.js.map