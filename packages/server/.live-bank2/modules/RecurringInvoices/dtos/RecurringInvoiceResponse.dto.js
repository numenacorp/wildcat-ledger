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
exports.RecurringInvoiceResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const ItemEntry_dto_1 = require("../../TransactionItemEntry/dto/ItemEntry.dto");
const CustomerResponse_dto_1 = require("../../Customers/dtos/CustomerResponse.dto");
const BranchLink_dto_1 = require("../../Branches/dtos/BranchLink.dto");
class RecurringInvoiceResponseDto {
}
exports.RecurringInvoiceResponseDto = RecurringInvoiceResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Recurring invoice ID', example: 1 }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Customer ID', example: 1 }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "customerId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'The customer of the recurring invoice profile',
        type: () => CustomerResponse_dto_1.CustomerResponseDto,
    }),
    (0, class_transformer_1.Type)(() => CustomerResponse_dto_1.CustomerResponseDto),
    __metadata("design:type", CustomerResponse_dto_1.CustomerResponseDto)
], RecurringInvoiceResponseDto.prototype, "customer", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'The branch of the recurring invoice profile',
        type: () => BranchLink_dto_1.BranchLinkDto,
    }),
    (0, class_transformer_1.Type)(() => BranchLink_dto_1.BranchLinkDto),
    __metadata("design:type", BranchLink_dto_1.BranchLinkDto)
], RecurringInvoiceResponseDto.prototype, "branch", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Profile name', example: 'Monthly retainer' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "profileName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Reference number' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Invoice message' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "invoiceMessage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Terms and conditions' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "termsConditions", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Currency code', example: 'USD' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Exchange rate', example: 1 }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Discount value' }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "discount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Discount type' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "discountType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Adjustment amount' }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "adjustment", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether tax is inclusive' }),
    __metadata("design:type", Boolean)
], RecurringInvoiceResponseDto.prototype, "isInclusiveTax", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Branch ID' }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Warehouse ID' }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "warehouseId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'PDF template ID' }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "pdfTemplateId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Profile status',
        enum: ['active', 'paused', 'completed'],
    }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Recurrence frequency',
        enum: ['day', 'week', 'month', 'year'],
    }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "frequency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Repeat interval', example: 1 }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "repeatInterval", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date', example: '2026-11-05' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'End date', example: '2027-11-05' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "endDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Maximum occurrences', example: 12 }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "maxOccurrences", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Generated occurrences count', example: 3 }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "occurrencesCount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Next invoice date',
        example: '2026-12-05',
    }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "nextInvoiceDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Last generated invoice date',
        example: '2026-11-05',
    }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "lastInvoiceDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Due date offset in days', example: 15 }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "dueDays", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Delivery mode',
        enum: ['draft', 'email'],
    }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "deliveryMode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Email subject override' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "emailSubject", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Email message override' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "emailMessage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Email CC recipients', type: [String] }),
    __metadata("design:type", Array)
], RecurringInvoiceResponseDto.prototype, "emailCc", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Email BCC recipients', type: [String] }),
    __metadata("design:type", Array)
], RecurringInvoiceResponseDto.prototype, "emailBcc", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether the PDF is attached' }),
    __metadata("design:type", Boolean)
], RecurringInvoiceResponseDto.prototype, "attachInvoice", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Last generation error' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "lastError", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Consecutive failure count' }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "failureCount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Recurring invoice line items',
        type: [ItemEntry_dto_1.ItemEntryDto],
    }),
    __metadata("design:type", Array)
], RecurringInvoiceResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Subtotal amount' }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "subtotal", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Tax amount' }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "taxAmount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Discount amount' }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "discountAmount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Total amount' }),
    __metadata("design:type", Number)
], RecurringInvoiceResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted start date' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "startDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted end date' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "endDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted next invoice date' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "nextInvoiceDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted last invoice date' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "lastInvoiceDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted created date' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "createdAtFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted total' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "totalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted subtotal' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "subtotalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted tax amount' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "taxAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted discount amount' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "discountAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted adjustment amount' }),
    __metadata("design:type", String)
], RecurringInvoiceResponseDto.prototype, "adjustmentFormatted", void 0);
//# sourceMappingURL=RecurringInvoiceResponse.dto.js.map