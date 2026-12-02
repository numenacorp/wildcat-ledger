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
exports.SaleInvoiceResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const ItemEntry_dto_1 = require("../../TransactionItemEntry/dto/ItemEntry.dto");
const Attachment_dto_1 = require("../../Attachments/dtos/Attachment.dto");
const BranchLink_dto_1 = require("../../Branches/dtos/BranchLink.dto");
const CustomerResponse_dto_1 = require("../../Customers/dtos/CustomerResponse.dto");
const SaleInvoice_dto_1 = require("../dtos/SaleInvoice.dto");
const SaleInvoiceTaxEntry_dto_1 = require("./SaleInvoiceTaxEntry.dto");
const Discount_1 = require("../../../common/types/Discount");
class SaleInvoiceResponseDto {
}
exports.SaleInvoiceResponseDto = SaleInvoiceResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the sale invoice',
        example: 1,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date of the invoice',
        example: '2023-01-01',
    }),
    __metadata("design:type", Date)
], SaleInvoiceResponseDto.prototype, "invoiceDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The due date of the invoice',
        example: '2023-01-15',
    }),
    __metadata("design:type", Date)
], SaleInvoiceResponseDto.prototype, "dueDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The invoice number',
        example: 'INV-001',
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "invoiceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The reference number',
        example: 'REF-001',
        required: false,
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the customer',
        example: 1,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "customerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The exchange rate for currency conversion',
        example: 1.0,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The currency code',
        example: 'USD',
        required: false,
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Custom message on the invoice',
        example: 'Thank you for your business',
        required: false,
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "invoiceMessage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Terms and conditions of the invoice',
        example: 'Payment due within 14 days',
        required: false,
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "termsConditions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether tax is inclusive in the item rates',
        example: false,
        required: false,
    }),
    __metadata("design:type", Boolean)
], SaleInvoiceResponseDto.prototype, "isInclusiveTax", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The line items of the invoice',
        type: [ItemEntry_dto_1.ItemEntryDto],
    }),
    __metadata("design:type", Array)
], SaleInvoiceResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The tax entries of the invoice',
        type: [SaleInvoiceTaxEntry_dto_1.SaleInvoiceTaxEntryDto],
        required: false,
    }),
    __metadata("design:type", Array)
], SaleInvoiceResponseDto.prototype, "taxes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the invoice was delivered',
        example: '2023-01-02',
        required: false,
    }),
    __metadata("design:type", Date)
], SaleInvoiceResponseDto.prototype, "deliveredAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the warehouse',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "warehouseId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the branch',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The nested branch summary',
        type: BranchLink_dto_1.BranchLinkDto,
        required: false,
    }),
    __metadata("design:type", BranchLink_dto_1.BranchLinkDto)
], SaleInvoiceResponseDto.prototype, "branch", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the project',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "projectId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The attachments of the invoice',
        type: [Attachment_dto_1.AttachmentLinkDto],
        required: false,
    }),
    __metadata("design:type", Array)
], SaleInvoiceResponseDto.prototype, "attachments", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payment methods associated with the invoice',
        type: [SaleInvoice_dto_1.PaymentMethodDto],
        required: false,
    }),
    __metadata("design:type", Array)
], SaleInvoiceResponseDto.prototype, "paymentMethods", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The discount value',
        example: 10,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "discount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The computed discount amount',
        example: 10,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "discountAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The type of discount (percentage or fixed)',
        enum: Discount_1.DiscountType,
        example: Discount_1.DiscountType.Percentage,
        required: false,
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "discountType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The adjustment amount',
        example: 5,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "adjustment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the PDF template',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "pdfTemplateId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The total amount of tax withheld',
        example: 50,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "taxAmountWithheld", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The balance of the invoice',
        example: 1000,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "balance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The amount paid',
        example: 500,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "paymentAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The amount credited',
        example: 0,
        required: false,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "creditedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The subtotal amount before tax and adjustments',
        example: 900,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "subtotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The total amount including tax and adjustments',
        example: 1000,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The due amount remaining to be paid',
        example: 500,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "dueAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the invoice is overdue',
        example: false,
    }),
    __metadata("design:type", Boolean)
], SaleInvoiceResponseDto.prototype, "isOverdue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the invoice is partially paid',
        example: true,
    }),
    __metadata("design:type", Boolean)
], SaleInvoiceResponseDto.prototype, "isPartiallyPaid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the invoice is fully paid',
        example: false,
    }),
    __metadata("design:type", Boolean)
], SaleInvoiceResponseDto.prototype, "isFullyPaid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the invoice is written off as bad debt',
        example: false,
        required: false,
    }),
    __metadata("design:type", Boolean)
], SaleInvoiceResponseDto.prototype, "isWrittenoff", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the invoice was created',
        example: '2023-01-01T00:00:00Z',
    }),
    __metadata("design:type", Date)
], SaleInvoiceResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the invoice was last updated',
        example: '2023-01-02T00:00:00Z',
        required: false,
    }),
    __metadata("design:type", Date)
], SaleInvoiceResponseDto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted invoice date',
        example: '2023-01-01',
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "invoiceDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted due date',
        example: '2023-01-15',
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "dueDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted created at date',
        example: '2023-01-01',
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "createdAtFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted due amount', example: '$500.00' }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "dueAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted payment amount',
        example: '$500.00',
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "paymentAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted balance amount',
        example: '$500.00',
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "balanceAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted exchange rate',
        example: '1.00',
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "exchangeRateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted subtotal', example: '$900.00' }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "subtotalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted subtotal in local currency',
        example: '$900.00',
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "subtotalLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted subtotal excluding tax',
        example: '$800.00',
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "subtotalExludingTaxFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted tax amount withheld',
        example: '$50.00',
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "taxAmountWithheldFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted tax amount withheld in local currency',
        example: '$50.00',
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "taxAmountWithheldLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted total', example: '$1,000.00' }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "totalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted total in local currency',
        example: '$1,000.00',
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "totalLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted discount amount',
        example: '$10.00',
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "discountAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted discount percentage',
        example: '10%',
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "discountPercentageFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted adjustment amount',
        example: '$5.00',
    }),
    __metadata("design:type", String)
], SaleInvoiceResponseDto.prototype, "adjustmentFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The customer of the invoice',
        type: () => CustomerResponse_dto_1.CustomerResponseDto,
    }),
    (0, class_transformer_1.Type)(() => CustomerResponse_dto_1.CustomerResponseDto),
    __metadata("design:type", CustomerResponse_dto_1.CustomerResponseDto)
], SaleInvoiceResponseDto.prototype, "customer", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the invoice has been delivered',
        example: false,
    }),
    __metadata("design:type", Boolean)
], SaleInvoiceResponseDto.prototype, "isDelivered", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of days the invoice is overdue',
        example: 0,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "overdueDays", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of days remaining until the invoice is due',
        example: 15,
    }),
    __metadata("design:type", Number)
], SaleInvoiceResponseDto.prototype, "remainingDays", void 0);
//# sourceMappingURL=SaleInvoiceResponse.dto.js.map