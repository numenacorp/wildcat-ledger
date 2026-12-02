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
exports.PaymentReceivedResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const Attachment_dto_1 = require("../../Attachments/dtos/Attachment.dto");
const AccountResponse_dto_1 = require("../../Accounts/dtos/AccountResponse.dto");
const BranchResponse_dto_1 = require("../../Branches/dtos/BranchResponse.dto");
const CustomerResponse_dto_1 = require("../../Customers/dtos/CustomerResponse.dto");
class PaymentReceivedEntryResponseDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID of the entry', example: 1 }),
    __metadata("design:type", Number)
], PaymentReceivedEntryResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Index of the entry', example: 0 }),
    __metadata("design:type", Number)
], PaymentReceivedEntryResponseDto.prototype, "index", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID of the payment received', example: 1 }),
    __metadata("design:type", Number)
], PaymentReceivedEntryResponseDto.prototype, "paymentReceiveId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID of the invoice', example: 10 }),
    __metadata("design:type", Number)
], PaymentReceivedEntryResponseDto.prototype, "invoiceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Amount paid for this invoice', example: 100 }),
    __metadata("design:type", Number)
], PaymentReceivedEntryResponseDto.prototype, "paymentAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted paid amount', example: '100.00' }),
    __metadata("design:type", String)
], PaymentReceivedEntryResponseDto.prototype, "paymentAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Invoice details',
        example: {
            id: 10,
            invoiceNo: 'INV-001',
            total: 1000,
            dueAmount: 500,
            customerId: 1,
        },
    }),
    __metadata("design:type", Object)
], PaymentReceivedEntryResponseDto.prototype, "invoice", void 0);
class PaymentReceivedResponseDto {
}
exports.PaymentReceivedResponseDto = PaymentReceivedResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the payment received',
        example: 1,
    }),
    __metadata("design:type", Number)
], PaymentReceivedResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The payment receive number', example: 'PR-001' }),
    __metadata("design:type", String)
], PaymentReceivedResponseDto.prototype, "paymentReceiveNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date of the payment',
        example: '2023-01-01',
    }),
    __metadata("design:type", Object)
], PaymentReceivedResponseDto.prototype, "paymentDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted payment date',
        example: '2023-01-01',
    }),
    __metadata("design:type", String)
], PaymentReceivedResponseDto.prototype, "formattedPaymentDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The customer ID', example: 1 }),
    __metadata("design:type", Number)
], PaymentReceivedResponseDto.prototype, "customerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The reference number',
        example: 'REF-001',
        required: false,
    }),
    __metadata("design:type", String)
], PaymentReceivedResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The amount received', example: 100 }),
    __metadata("design:type", Number)
], PaymentReceivedResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted amount', example: '100.00' }),
    __metadata("design:type", String)
], PaymentReceivedResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted total', example: '100.00 USD' }),
    __metadata("design:type", String)
], PaymentReceivedResponseDto.prototype, "formattedTotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The currency code', example: 'USD' }),
    __metadata("design:type", String)
], PaymentReceivedResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The exchange rate', example: 1.0 }),
    __metadata("design:type", Number)
], PaymentReceivedResponseDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The formatted exchange rate', example: '1.00' }),
    __metadata("design:type", String)
], PaymentReceivedResponseDto.prototype, "formattedExchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The statement or note',
        example: 'Payment for invoice INV-001',
        required: false,
    }),
    __metadata("design:type", String)
], PaymentReceivedResponseDto.prototype, "statement", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The ID of the deposit account', example: 2 }),
    __metadata("design:type", Number)
], PaymentReceivedResponseDto.prototype, "depositAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Deposit account details',
        type: () => AccountResponse_dto_1.AccountResponseDto,
    }),
    (0, class_transformer_1.Type)(() => AccountResponse_dto_1.AccountResponseDto),
    __metadata("design:type", AccountResponse_dto_1.AccountResponseDto)
], PaymentReceivedResponseDto.prototype, "depositAccount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The customer of the payment received',
        type: () => CustomerResponse_dto_1.CustomerResponseDto,
    }),
    (0, class_transformer_1.Type)(() => CustomerResponse_dto_1.CustomerResponseDto),
    __metadata("design:type", CustomerResponse_dto_1.CustomerResponseDto)
], PaymentReceivedResponseDto.prototype, "customer", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the branch',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], PaymentReceivedResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Branch details',
        type: () => BranchResponse_dto_1.BranchResponseDto,
        required: false,
    }),
    (0, class_transformer_1.Type)(() => BranchResponse_dto_1.BranchResponseDto),
    __metadata("design:type", BranchResponse_dto_1.BranchResponseDto)
], PaymentReceivedResponseDto.prototype, "branch", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the PDF template',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], PaymentReceivedResponseDto.prototype, "pdfTemplateId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'PDF template details',
        required: false,
        example: {
            id: 1,
            templateName: 'Default',
            resource: 'PaymentReceive',
            attributes: { primaryColor: '#000000' },
        },
    }),
    __metadata("design:type", Object)
], PaymentReceivedResponseDto.prototype, "pdfTemplate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The user ID who created the payment',
        example: 5,
    }),
    __metadata("design:type", Number)
], PaymentReceivedResponseDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the payment was created',
        example: '2023-01-01T00:00:00Z',
    }),
    __metadata("design:type", Object)
], PaymentReceivedResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted created at date',
        example: '2023-01-01',
    }),
    __metadata("design:type", String)
], PaymentReceivedResponseDto.prototype, "formattedCreatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the payment was last updated',
        example: '2023-01-02T00:00:00Z',
        required: false,
    }),
    __metadata("design:type", Object)
], PaymentReceivedResponseDto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The entries of the payment received',
        type: [PaymentReceivedEntryResponseDto],
        example: [
            {
                id: 1,
                index: 0,
                paymentReceiveId: 1,
                invoiceId: 10,
                paymentAmount: 100,
                paymentAmountFormatted: '100.00',
                invoice: {
                    id: 10,
                    invoiceNo: 'INV-001',
                    total: 1000,
                    dueAmount: 500,
                    customerId: 1,
                },
            },
        ],
    }),
    (0, class_transformer_1.Type)(() => PaymentReceivedEntryResponseDto),
    __metadata("design:type", Array)
], PaymentReceivedResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The attachments of the payment received',
        type: [Attachment_dto_1.AttachmentLinkDto],
        required: false,
        example: [{ key: 'file-uuid-1' }, { key: 'file-uuid-2' }],
    }),
    (0, class_transformer_1.Type)(() => Attachment_dto_1.AttachmentLinkDto),
    __metadata("design:type", Array)
], PaymentReceivedResponseDto.prototype, "attachments", void 0);
//# sourceMappingURL=PaymentReceivedResponse.dto.js.map