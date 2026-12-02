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
exports.EditPaymentReceivedDto = exports.CreatePaymentReceivedDto = exports.CommandPaymentReceivedDto = exports.PaymentReceivedEntryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const Validators_1 = require("../../../common/decorators/Validators");
const Attachment_dto_1 = require("../../Attachments/dtos/Attachment.dto");
class PaymentReceivedEntryDto {
}
exports.PaymentReceivedEntryDto = PaymentReceivedEntryDto;
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], PaymentReceivedEntryDto.prototype, "id", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], PaymentReceivedEntryDto.prototype, "index", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], PaymentReceivedEntryDto.prototype, "paymentReceiveId", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], PaymentReceivedEntryDto.prototype, "invoiceId", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], PaymentReceivedEntryDto.prototype, "paymentAmount", void 0);
class CommandPaymentReceivedDto {
}
exports.CommandPaymentReceivedDto = CommandPaymentReceivedDto;
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ description: 'The id of the customer', example: 1 }),
    __metadata("design:type", Number)
], CommandPaymentReceivedDto.prototype, "customerId", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The payment date of the payment received',
        example: '2021-01-01',
    }),
    __metadata("design:type", Object)
], CommandPaymentReceivedDto.prototype, "paymentDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The amount of the payment received',
        example: 100,
    }),
    __metadata("design:type", Number)
], CommandPaymentReceivedDto.prototype, "amount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The exchange rate of the payment received',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandPaymentReceivedDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The reference number of the payment received',
        example: '123456',
    }),
    __metadata("design:type", String)
], CommandPaymentReceivedDto.prototype, "referenceNo", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the deposit account',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandPaymentReceivedDto.prototype, "depositAccountId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The payment receive number of the payment received',
        example: '123456',
    }),
    __metadata("design:type", String)
], CommandPaymentReceivedDto.prototype, "paymentReceiveNo", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The statement of the payment received',
        example: '123456',
    }),
    __metadata("design:type", String)
], CommandPaymentReceivedDto.prototype, "statement", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => PaymentReceivedEntryDto),
    (0, swagger_1.ApiProperty)({
        description: 'The entries of the payment received',
        example: [{ invoiceId: 1, paymentAmount: 100 }],
    }),
    __metadata("design:type", Array)
], CommandPaymentReceivedDto.prototype, "entries", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the branch',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandPaymentReceivedDto.prototype, "branchId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => Attachment_dto_1.AttachmentLinkDto),
    (0, swagger_1.ApiProperty)({
        description: 'The attachments of the payment received',
        example: [
            {
                id: 1,
                type: 'bill',
            },
        ],
    }),
    __metadata("design:type", Array)
], CommandPaymentReceivedDto.prototype, "attachments", void 0);
class CreatePaymentReceivedDto extends CommandPaymentReceivedDto {
}
exports.CreatePaymentReceivedDto = CreatePaymentReceivedDto;
class EditPaymentReceivedDto extends CommandPaymentReceivedDto {
}
exports.EditPaymentReceivedDto = EditPaymentReceivedDto;
//# sourceMappingURL=PaymentReceived.dto.js.map