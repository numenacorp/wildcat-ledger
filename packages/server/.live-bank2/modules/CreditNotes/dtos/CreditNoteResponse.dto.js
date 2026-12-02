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
exports.CreditNoteResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const ItemEntry_dto_1 = require("../../TransactionItemEntry/dto/ItemEntry.dto");
const Attachment_dto_1 = require("../../Attachments/dtos/Attachment.dto");
const BranchLink_dto_1 = require("../../Branches/dtos/BranchLink.dto");
const CustomerResponse_dto_1 = require("../../Customers/dtos/CustomerResponse.dto");
const Discount_1 = require("../../../common/types/Discount");
class CreditNoteResponseDto {
}
exports.CreditNoteResponseDto = CreditNoteResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the credit note',
        example: 1,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date of the credit note',
        example: '2023-01-01',
    }),
    __metadata("design:type", Date)
], CreditNoteResponseDto.prototype, "creditNoteDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The credit note number', example: 'CN-001' }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "creditNoteNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The reference number',
        example: 'REF-001',
        required: false,
    }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The ID of the customer', example: 1 }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "customerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The exchange rate for currency conversion',
        example: 1.0,
        required: false,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The currency code',
        example: 'USD',
        required: false,
    }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Custom note on the credit note',
        example: 'Thank you for your business',
        required: false,
    }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Terms and conditions of the credit note',
        example: 'Valid for 30 days',
        required: false,
    }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "termsConditions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the credit note is open',
        example: true,
    }),
    __metadata("design:type", Boolean)
], CreditNoteResponseDto.prototype, "isOpen", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the credit note is closed',
        example: false,
    }),
    __metadata("design:type", Boolean)
], CreditNoteResponseDto.prototype, "isClosed", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the credit note is draft',
        example: false,
        required: false,
    }),
    __metadata("design:type", Boolean)
], CreditNoteResponseDto.prototype, "isDraft", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the credit note is published',
        example: true,
        required: false,
    }),
    __metadata("design:type", Boolean)
], CreditNoteResponseDto.prototype, "isPublished", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The line items of the credit note',
        type: [ItemEntry_dto_1.ItemEntryDto],
    }),
    __metadata("design:type", Array)
], CreditNoteResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the warehouse',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "warehouseId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the branch',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The nested branch summary',
        type: BranchLink_dto_1.BranchLinkDto,
        required: false,
    }),
    __metadata("design:type", BranchLink_dto_1.BranchLinkDto)
], CreditNoteResponseDto.prototype, "branch", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The attachments of the credit note',
        type: [Attachment_dto_1.AttachmentLinkDto],
        required: false,
    }),
    __metadata("design:type", Array)
], CreditNoteResponseDto.prototype, "attachments", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The discount value',
        example: 10,
        required: false,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "discount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The type of discount (percentage or fixed)',
        enum: Discount_1.DiscountType,
        example: Discount_1.DiscountType.Percentage,
        required: false,
    }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "discountType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The adjustment amount',
        example: 5,
        required: false,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "adjustment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the PDF template',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "pdfTemplateId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The total amount of credits remaining',
        example: 100,
        required: false,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "creditsRemaining", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The total amount of credits used',
        example: 50,
        required: false,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "creditsUsed", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The subtotal amount before discount and adjustments',
        example: 900,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "subtotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The subtotal amount in local currency',
        example: 900,
        required: false,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "subtotalLocal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The discount amount',
        example: 10,
        required: false,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "discountAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The discount amount in local currency',
        example: 10,
        required: false,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "discountAmountLocal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The discount percentage',
        example: 10,
        required: false,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "discountPercentage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The adjustment amount in local currency',
        example: 5,
        required: false,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "adjustmentLocal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The total amount after discount and adjustments',
        example: 1000,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The total amount in local currency',
        example: 1000,
        required: false,
    }),
    __metadata("design:type", Number)
], CreditNoteResponseDto.prototype, "totalLocal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the credit note was created',
        example: '2023-01-01T00:00:00Z',
    }),
    __metadata("design:type", Date)
], CreditNoteResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the credit note was last updated',
        example: '2023-01-02T00:00:00Z',
        required: false,
    }),
    __metadata("design:type", Date)
], CreditNoteResponseDto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted credit note date',
        example: '2023-01-01',
    }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "formattedCreditNoteDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted created at date',
        example: '2023-01-01',
    }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "formattedCreatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted amount', example: '$1,000.00' }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted credits remaining',
        example: '$100.00',
    }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "formattedCreditsRemaining", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted credits used', example: '$50.00' }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "formattedCreditsUsed", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted subtotal', example: '$900.00' }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "formattedSubtotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted discount amount', example: '$10.00' }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "discountAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted discount amount in local currency',
        example: '$10.00',
    }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "discountAmountLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted discount percentage', example: '10%' }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "discountPercentageFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted adjustment', example: '$5.00' }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "adjustmentFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted adjustment in local currency',
        example: '$5.00',
    }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "adjustmentLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted total', example: '$1,000.00' }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "totalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted total in local currency',
        example: '$1,000.00',
    }),
    __metadata("design:type", String)
], CreditNoteResponseDto.prototype, "totalLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The customer of the credit note',
        type: () => CustomerResponse_dto_1.CustomerResponseDto,
    }),
    (0, class_transformer_1.Type)(() => CustomerResponse_dto_1.CustomerResponseDto),
    __metadata("design:type", CustomerResponse_dto_1.CustomerResponseDto)
], CreditNoteResponseDto.prototype, "customer", void 0);
//# sourceMappingURL=CreditNoteResponse.dto.js.map