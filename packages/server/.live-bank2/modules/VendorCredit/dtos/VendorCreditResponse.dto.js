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
exports.VendorCreditResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const ItemEntry_dto_1 = require("../../TransactionItemEntry/dto/ItemEntry.dto");
const Attachment_dto_1 = require("../../Attachments/dtos/Attachment.dto");
const BranchResponse_dto_1 = require("../../Branches/dtos/BranchResponse.dto");
const VendorResponse_dto_1 = require("../../Vendors/dtos/VendorResponse.dto");
const Discount_1 = require("../../../common/types/Discount");
class VendorCreditResponseDto {
}
exports.VendorCreditResponseDto = VendorCreditResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the vendor credit',
        example: 1,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The vendor credit number',
        example: 'VC-2024-001',
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "vendorCreditNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date of the vendor credit',
        example: '2024-03-15',
    }),
    __metadata("design:type", Date)
], VendorCreditResponseDto.prototype, "vendorCreditDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The reference number',
        example: 'PO-2024-001',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the vendor',
        example: 1001,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "vendorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The vendor credit amount',
        example: 1000,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The currency code',
        example: 'USD',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The exchange rate for currency conversion',
        example: 1.25,
        required: false,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Additional notes about the vendor credit',
        example: 'Credit for returned goods',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date the vendor credit was opened',
        example: '2024-03-15',
        required: false,
    }),
    __metadata("design:type", Date)
], VendorCreditResponseDto.prototype, "openedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the user who created the vendor credit',
        example: 1,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The amount already refunded',
        example: 0,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "refundedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The amount already invoiced (applied to bills)',
        example: 0,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "invoicedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The adjustment amount',
        example: 0,
        required: false,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "adjustment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The discount value',
        example: 0,
        required: false,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "discount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The type of discount (percentage or fixed)',
        enum: Discount_1.DiscountType,
        example: Discount_1.DiscountType.Amount,
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "discountType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the branch',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the warehouse',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "warehouseId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The line items of the vendor credit',
        type: [ItemEntry_dto_1.ItemEntryDto],
    }),
    (0, class_transformer_1.Type)(() => ItemEntry_dto_1.ItemEntryDto),
    __metadata("design:type", Array)
], VendorCreditResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Branch details',
        type: () => BranchResponse_dto_1.BranchResponseDto,
        required: false,
    }),
    (0, class_transformer_1.Type)(() => BranchResponse_dto_1.BranchResponseDto),
    __metadata("design:type", BranchResponse_dto_1.BranchResponseDto)
], VendorCreditResponseDto.prototype, "branch", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vendor details',
        type: () => VendorResponse_dto_1.VendorResponseDto,
        required: false,
    }),
    (0, class_transformer_1.Type)(() => VendorResponse_dto_1.VendorResponseDto),
    __metadata("design:type", VendorResponse_dto_1.VendorResponseDto)
], VendorCreditResponseDto.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The attachments of the vendor credit',
        type: [Attachment_dto_1.AttachmentLinkDto],
        required: false,
    }),
    __metadata("design:type", Array)
], VendorCreditResponseDto.prototype, "attachments", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the vendor credit is in draft state',
        example: false,
    }),
    __metadata("design:type", Boolean)
], VendorCreditResponseDto.prototype, "isDraft", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the vendor credit has been published',
        example: true,
    }),
    __metadata("design:type", Boolean)
], VendorCreditResponseDto.prototype, "isPublished", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the vendor credit is open (has remaining credits)',
        example: true,
    }),
    __metadata("design:type", Boolean)
], VendorCreditResponseDto.prototype, "isOpen", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the vendor credit is closed (no remaining credits)',
        example: false,
    }),
    __metadata("design:type", Boolean)
], VendorCreditResponseDto.prototype, "isClosed", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The remaining credits available',
        example: 1000,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "creditsRemaining", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The subtotal (equal to amount)',
        example: 1000,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "subtotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The total amount after discount and adjustment',
        example: 950,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The amount in the local currency',
        example: 1250,
        required: false,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "localAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The subtotal in the local currency',
        example: 1250,
        required: false,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "subtotalLocal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The total in the local currency',
        example: 1187.5,
        required: false,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "totalLocal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The computed discount amount',
        example: 50,
        required: false,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "discountAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The computed discount amount in local currency',
        example: 62.5,
        required: false,
        nullable: true,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "discountAmountLocal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The discount percentage (only when discountType is Percentage)',
        example: 10,
        required: false,
        nullable: true,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "discountPercentage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The adjustment amount in local currency',
        example: 0,
        required: false,
        nullable: true,
    }),
    __metadata("design:type", Number)
], VendorCreditResponseDto.prototype, "adjustmentLocal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted vendor credit date',
        example: '2024-03-15',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "formattedVendorCreditDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted created at date',
        example: '2024-03-15',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "formattedCreatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted vendor credit amount',
        example: '$1,000.00',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted subtotal',
        example: '1,000.00',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "formattedSubtotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted credits remaining',
        example: '$1,000.00',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "formattedCreditsRemaining", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted invoiced amount',
        example: '$0.00',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "formattedInvoicedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted discount amount',
        example: '$50.00',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "discountAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted discount amount in local currency',
        example: '$62.50',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "discountAmountLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted discount percentage',
        example: '10%',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "discountPercentageFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted adjustment amount',
        example: '$0.00',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "adjustmentFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted adjustment amount in local currency',
        example: '$0.00',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "adjustmentLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted total amount',
        example: '$950.00',
        required: false,
    }),
    __metadata("design:type", String)
], VendorCreditResponseDto.prototype, "totalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the vendor credit was created',
        example: '2024-03-15T00:00:00Z',
    }),
    __metadata("design:type", Date)
], VendorCreditResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the vendor credit was last updated',
        example: '2024-03-16T00:00:00Z',
        required: false,
    }),
    __metadata("design:type", Date)
], VendorCreditResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=VendorCreditResponse.dto.js.map