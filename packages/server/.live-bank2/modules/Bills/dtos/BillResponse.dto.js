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
exports.BillResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const ItemEntry_dto_1 = require("../../TransactionItemEntry/dto/ItemEntry.dto");
const Attachment_dto_1 = require("../../Attachments/dtos/Attachment.dto");
const BranchResponse_dto_1 = require("../../Branches/dtos/BranchResponse.dto");
const SaleInvoiceTaxEntry_dto_1 = require("../../SaleInvoices/dtos/SaleInvoiceTaxEntry.dto");
const VendorResponse_dto_1 = require("../../Vendors/dtos/VendorResponse.dto");
const Discount_1 = require("../../../common/types/Discount");
class BillResponseDto {
}
exports.BillResponseDto = BillResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the bill',
        example: 1,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The bill number',
        example: 'BILL-2024-001',
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "billNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date the bill was issued',
        example: '2024-03-15',
    }),
    __metadata("design:type", Date)
], BillResponseDto.prototype, "billDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The due date of the bill',
        example: '2024-04-15',
    }),
    __metadata("design:type", Date)
], BillResponseDto.prototype, "dueDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The reference number',
        example: 'PO-2024-001',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the vendor',
        example: 1001,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "vendorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The exchange rate for currency conversion',
        example: 1.25,
        required: false,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The currency code',
        example: 'USD',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Additional notes about the bill',
        example: 'Office supplies and equipment for Q2 2024',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether tax is inclusive in the item rates',
        example: false,
        required: false,
    }),
    __metadata("design:type", Boolean)
], BillResponseDto.prototype, "isInclusiveTax", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The line items of the bill',
        type: [ItemEntry_dto_1.ItemEntryDto],
    }),
    __metadata("design:type", Array)
], BillResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The tax entries of the bill',
        type: [SaleInvoiceTaxEntry_dto_1.SaleInvoiceTaxEntryDto],
        required: false,
    }),
    __metadata("design:type", Array)
], BillResponseDto.prototype, "taxes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the warehouse',
        example: 101,
        required: false,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "warehouseId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the branch',
        example: 201,
        required: false,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Branch details',
        type: () => BranchResponse_dto_1.BranchResponseDto,
        required: false,
    }),
    (0, class_transformer_1.Type)(() => BranchResponse_dto_1.BranchResponseDto),
    __metadata("design:type", BranchResponse_dto_1.BranchResponseDto)
], BillResponseDto.prototype, "branch", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the project',
        example: 301,
        required: false,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "projectId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The attachments of the bill',
        type: [Attachment_dto_1.AttachmentLinkDto],
        required: false,
    }),
    __metadata("design:type", Array)
], BillResponseDto.prototype, "attachments", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The discount value',
        example: 100,
        required: false,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "discount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The computed discount amount',
        example: 100,
        required: false,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "discountAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The type of discount (percentage or fixed)',
        enum: Discount_1.DiscountType,
        example: Discount_1.DiscountType.Amount,
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "discountType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The adjustment amount',
        example: 50,
        required: false,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "adjustment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The total amount of tax withheld',
        example: 50,
        required: false,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "taxAmountWithheld", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The balance of the bill',
        example: 1000,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "balance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The amount paid',
        example: 500,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "paymentAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The amount credited',
        example: 0,
        required: false,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "creditedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The subtotal amount before tax and adjustments',
        example: 900,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "subtotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The total amount including tax and adjustments',
        example: 1000,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The due amount remaining to be paid',
        example: 500,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "dueAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the bill is overdue',
        example: false,
    }),
    __metadata("design:type", Boolean)
], BillResponseDto.prototype, "isOverdue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the bill is partially paid',
        example: true,
    }),
    __metadata("design:type", Boolean)
], BillResponseDto.prototype, "isPartiallyPaid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the bill is fully paid',
        example: false,
    }),
    __metadata("design:type", Boolean)
], BillResponseDto.prototype, "isFullyPaid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the bill is currently open for editing',
        example: false,
        required: false,
    }),
    __metadata("design:type", Boolean)
], BillResponseDto.prototype, "isOpen", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the bill was created',
        example: '2024-03-15T00:00:00Z',
    }),
    __metadata("design:type", Date)
], BillResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the bill was last updated',
        example: '2024-03-16T00:00:00Z',
        required: false,
    }),
    __metadata("design:type", Date)
], BillResponseDto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted bill date',
        example: '2024-03-15',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "formattedBillDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted due date',
        example: '2024-04-15',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "formattedDueDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted created at date',
        example: '2024-03-15',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "formattedCreatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted bill amount',
        example: '$1,000.00',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted payment amount',
        example: '$500.00',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "formattedPaymentAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted balance amount',
        example: '$500.00',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "formattedBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted due amount',
        example: '$500.00',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "formattedDueAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted exchange rate',
        example: '1.25',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "formattedExchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted subtotal',
        example: '$900.00',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "subtotalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted subtotal in local currency',
        example: '$900.00',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "subtotalLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted subtotal excluding tax',
        example: '$800.00',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "subtotalExcludingTaxFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted tax amount withheld in local currency',
        example: '$50.00',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "taxAmountWithheldLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted total',
        example: '$1,000.00',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "totalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted total in local currency',
        example: '$1,000.00',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "totalLocalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted discount amount',
        example: '$100.00',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "discountAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted discount percentage',
        example: '10%',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "discountPercentageFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted adjustment amount',
        example: '$50.00',
        required: false,
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "adjustmentFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The vendor of the bill',
        type: () => VendorResponse_dto_1.VendorResponseDto,
    }),
    (0, class_transformer_1.Type)(() => VendorResponse_dto_1.VendorResponseDto),
    __metadata("design:type", VendorResponse_dto_1.VendorResponseDto)
], BillResponseDto.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of days the bill is overdue',
        example: 0,
        nullable: true,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "overdueDays", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of days remaining until the bill is due',
        example: 15,
        nullable: true,
    }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "remainingDays", void 0);
//# sourceMappingURL=BillResponse.dto.js.map