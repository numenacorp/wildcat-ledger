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
exports.BillPaymentResponseDto = exports.BillPaymentEntryResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const Attachment_dto_1 = require("../../Attachments/dtos/Attachment.dto");
const AccountResponse_dto_1 = require("../../Accounts/dtos/AccountResponse.dto");
const VendorResponse_dto_1 = require("../../Vendors/dtos/VendorResponse.dto");
class BillResponseDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The bill ID', example: 1 }),
    __metadata("design:type", Number)
], BillResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The bill number', example: 'BILL-001' }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "billNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted bill date',
        example: '2024-01-01',
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "formattedBillDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted due date', example: '2024-01-15' }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "formattedDueDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted total amount',
        example: '1,000.00 USD',
    }),
    __metadata("design:type", String)
], BillResponseDto.prototype, "totalFormatted", void 0);
class BillPaymentEntryResponseDto {
}
exports.BillPaymentEntryResponseDto = BillPaymentEntryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payment amount formatted',
        example: '100.00',
    }),
    __metadata("design:type", String)
], BillPaymentEntryResponseDto.prototype, "paymentAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The bill details', type: BillResponseDto }),
    (0, class_transformer_1.Type)(() => BillResponseDto),
    __metadata("design:type", BillResponseDto)
], BillPaymentEntryResponseDto.prototype, "bill", void 0);
class BillPaymentResponseDto {
}
exports.BillPaymentResponseDto = BillPaymentResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the bill payment',
        example: 1,
    }),
    __metadata("design:type", Number)
], BillPaymentResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The vendor ID', example: 1 }),
    __metadata("design:type", Number)
], BillPaymentResponseDto.prototype, "vendorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The amount paid', example: 100 }),
    __metadata("design:type", Number)
], BillPaymentResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The currency code',
        example: 'USD',
        required: false,
    }),
    __metadata("design:type", String)
], BillPaymentResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The payment account ID', example: 2 }),
    __metadata("design:type", Number)
], BillPaymentResponseDto.prototype, "paymentAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payment number',
        example: 'PAY-2024-001',
        required: false,
    }),
    __metadata("design:type", String)
], BillPaymentResponseDto.prototype, "paymentNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The payment date', example: '2024-01-01' }),
    __metadata("design:type", String)
], BillPaymentResponseDto.prototype, "paymentDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted payment date',
        example: '2024-01-01',
    }),
    __metadata("design:type", String)
], BillPaymentResponseDto.prototype, "formattedPaymentDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The exchange rate',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], BillPaymentResponseDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Statement or note',
        example: 'Payment for January bills',
        required: false,
    }),
    __metadata("design:type", String)
], BillPaymentResponseDto.prototype, "statement", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Reference number',
        example: 'REF-123',
        required: false,
    }),
    __metadata("design:type", String)
], BillPaymentResponseDto.prototype, "reference", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The branch ID', example: 1, required: false }),
    __metadata("design:type", Number)
], BillPaymentResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted amount', example: '100.00 USD' }),
    __metadata("design:type", String)
], BillPaymentResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted total', example: '100.00 USD' }),
    __metadata("design:type", String)
], BillPaymentResponseDto.prototype, "formattedTotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted subtotal', example: '100.00 USD' }),
    __metadata("design:type", String)
], BillPaymentResponseDto.prototype, "formattedSubtotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the payment was created',
        example: '2024-01-01T12:00:00Z',
    }),
    __metadata("design:type", Date)
], BillPaymentResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted created at date',
        example: '2024-01-01',
    }),
    __metadata("design:type", String)
], BillPaymentResponseDto.prototype, "formattedCreatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the payment was last updated',
        example: '2024-01-02T12:00:00Z',
        required: false,
    }),
    __metadata("design:type", Date)
], BillPaymentResponseDto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The entries of the bill payment',
        type: [BillPaymentEntryResponseDto],
    }),
    (0, class_transformer_1.Type)(() => BillPaymentEntryResponseDto),
    __metadata("design:type", Array)
], BillPaymentResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The attachments of the bill payment',
        type: [Attachment_dto_1.AttachmentLinkDto],
        required: false,
    }),
    (0, class_transformer_1.Type)(() => Attachment_dto_1.AttachmentLinkDto),
    __metadata("design:type", Array)
], BillPaymentResponseDto.prototype, "attachments", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The vendor of the bill payment',
        type: () => VendorResponse_dto_1.VendorResponseDto,
    }),
    (0, class_transformer_1.Type)(() => VendorResponse_dto_1.VendorResponseDto),
    __metadata("design:type", VendorResponse_dto_1.VendorResponseDto)
], BillPaymentResponseDto.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payment account of the bill payment',
        type: () => AccountResponse_dto_1.AccountResponseDto,
    }),
    (0, class_transformer_1.Type)(() => AccountResponse_dto_1.AccountResponseDto),
    __metadata("design:type", AccountResponse_dto_1.AccountResponseDto)
], BillPaymentResponseDto.prototype, "paymentAccount", void 0);
//# sourceMappingURL=BillPaymentResponse.dto.js.map