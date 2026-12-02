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
exports.PaymentReceiveMailStateResponseDto = exports.PaymentReceiveMailEntryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const PaymentReceiveMailOpts_dto_1 = require("./PaymentReceiveMailOpts.dto");
class PaymentReceiveMailEntryDto {
}
exports.PaymentReceiveMailEntryDto = PaymentReceiveMailEntryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The invoice number',
        example: 'INV-001',
    }),
    __metadata("design:type", String)
], PaymentReceiveMailEntryDto.prototype, "invoiceNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted paid amount',
        example: '$500.00',
    }),
    __metadata("design:type", String)
], PaymentReceiveMailEntryDto.prototype, "paidAmount", void 0);
class PaymentReceiveMailStateResponseDto {
}
exports.PaymentReceiveMailStateResponseDto = PaymentReceiveMailStateResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The organization company name',
        example: 'Acme Inc.',
    }),
    __metadata("design:type", String)
], PaymentReceiveMailStateResponseDto.prototype, "companyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The company logo URI',
        example: 'https://example.com/logo.png',
        required: false,
    }),
    __metadata("design:type", String)
], PaymentReceiveMailStateResponseDto.prototype, "companyLogoUri", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The primary brand color',
        example: '#2563eb',
        required: false,
    }),
    __metadata("design:type", String)
], PaymentReceiveMailStateResponseDto.prototype, "primaryColor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The customer display name',
        example: 'John Doe',
    }),
    __metadata("design:type", String)
], PaymentReceiveMailStateResponseDto.prototype, "customerName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payment invoice entries',
        type: [PaymentReceiveMailEntryDto],
    }),
    __metadata("design:type", Array)
], PaymentReceiveMailStateResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Sender email addresses',
        type: [String],
    }),
    __metadata("design:type", Array)
], PaymentReceiveMailStateResponseDto.prototype, "from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Recipient email addresses',
        type: [String],
    }),
    __metadata("design:type", Array)
], PaymentReceiveMailStateResponseDto.prototype, "to", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'CC recipient email addresses',
        type: [String],
        required: false,
    }),
    __metadata("design:type", Array)
], PaymentReceiveMailStateResponseDto.prototype, "cc", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'BCC recipient email addresses',
        type: [String],
        required: false,
    }),
    __metadata("design:type", Array)
], PaymentReceiveMailStateResponseDto.prototype, "bcc", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The email subject' }),
    __metadata("design:type", String)
], PaymentReceiveMailStateResponseDto.prototype, "subject", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The email body message' }),
    __metadata("design:type", String)
], PaymentReceiveMailStateResponseDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Available sender address options',
        type: [PaymentReceiveMailOpts_dto_1.PaymentReceiveMailAddressItemDto],
    }),
    __metadata("design:type", Array)
], PaymentReceiveMailStateResponseDto.prototype, "fromOptions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Available recipient address options',
        type: [PaymentReceiveMailOpts_dto_1.PaymentReceiveMailAddressItemDto],
    }),
    __metadata("design:type", Array)
], PaymentReceiveMailStateResponseDto.prototype, "toOptions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ISO payment date',
        example: '2024-03-15',
    }),
    __metadata("design:type", String)
], PaymentReceiveMailStateResponseDto.prototype, "paymentDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The human-readable payment date',
        example: 'March 15, 2024',
    }),
    __metadata("design:type", String)
], PaymentReceiveMailStateResponseDto.prototype, "paymentDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The numeric payment total',
        example: 500,
    }),
    __metadata("design:type", Number)
], PaymentReceiveMailStateResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted payment total',
        example: '$500.00',
    }),
    __metadata("design:type", String)
], PaymentReceiveMailStateResponseDto.prototype, "totalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The numeric payment subtotal',
        example: 500,
    }),
    __metadata("design:type", Number)
], PaymentReceiveMailStateResponseDto.prototype, "subtotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted payment subtotal',
        example: '$500.00',
    }),
    __metadata("design:type", String)
], PaymentReceiveMailStateResponseDto.prototype, "subtotalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payment receive number',
        example: 'PR-0001',
    }),
    __metadata("design:type", String)
], PaymentReceiveMailStateResponseDto.prototype, "paymentNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Template format arguments',
        type: Object,
        required: false,
    }),
    __metadata("design:type", Object)
], PaymentReceiveMailStateResponseDto.prototype, "formatArgs", void 0);
//# sourceMappingURL=PaymentReceiveMailStateResponse.dto.js.map