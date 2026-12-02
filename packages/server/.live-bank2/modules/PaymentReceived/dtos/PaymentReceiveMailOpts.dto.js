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
exports.PaymentReceiveMailOptsDto = exports.PaymentReceiveMailAddressItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class PaymentReceiveMailAddressItemDto {
}
exports.PaymentReceiveMailAddressItemDto = PaymentReceiveMailAddressItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The email address',
        example: 'john@example.com',
    }),
    __metadata("design:type", String)
], PaymentReceiveMailAddressItemDto.prototype, "mail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The display label for the address',
        example: 'John Doe',
    }),
    __metadata("design:type", String)
], PaymentReceiveMailAddressItemDto.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether this is the primary address',
        example: true,
        required: false,
    }),
    __metadata("design:type", Boolean)
], PaymentReceiveMailAddressItemDto.prototype, "primary", void 0);
class PaymentReceiveMailOptsDto {
}
exports.PaymentReceiveMailOptsDto = PaymentReceiveMailOptsDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Sender email addresses',
        example: ['billing@company.com'],
        type: [String],
    }),
    __metadata("design:type", Array)
], PaymentReceiveMailOptsDto.prototype, "from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Recipient email addresses',
        example: ['customer@example.com'],
        type: [String],
    }),
    __metadata("design:type", Array)
], PaymentReceiveMailOptsDto.prototype, "to", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'CC recipient email addresses',
        example: ['accounting@company.com'],
        type: [String],
        required: false,
    }),
    __metadata("design:type", Array)
], PaymentReceiveMailOptsDto.prototype, "cc", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'BCC recipient email addresses',
        type: [String],
        required: false,
    }),
    __metadata("design:type", Array)
], PaymentReceiveMailOptsDto.prototype, "bcc", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The email subject',
        example: 'Payment Received',
    }),
    __metadata("design:type", String)
], PaymentReceiveMailOptsDto.prototype, "subject", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The email body message',
        example: 'We have received your payment.',
    }),
    __metadata("design:type", String)
], PaymentReceiveMailOptsDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Available recipient address options',
        type: [PaymentReceiveMailAddressItemDto],
    }),
    __metadata("design:type", Array)
], PaymentReceiveMailOptsDto.prototype, "toOptions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Available sender address options',
        type: [PaymentReceiveMailAddressItemDto],
    }),
    __metadata("design:type", Array)
], PaymentReceiveMailOptsDto.prototype, "fromOptions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Template format arguments',
        type: Object,
        required: false,
    }),
    __metadata("design:type", Object)
], PaymentReceiveMailOptsDto.prototype, "formatArgs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether to attach the payment PDF',
        example: true,
        required: false,
    }),
    __metadata("design:type", Boolean)
], PaymentReceiveMailOptsDto.prototype, "attachPdf", void 0);
//# sourceMappingURL=PaymentReceiveMailOpts.dto.js.map