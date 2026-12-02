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
exports.EditBillPaymentDto = exports.CreateBillPaymentDto = exports.CommandBillPaymentDTO = exports.BillPaymentEntryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const Attachment_dto_1 = require("../../Attachments/dtos/Attachment.dto");
const Validators_1 = require("../../../common/decorators/Validators");
class BillPaymentEntryDto {
}
exports.BillPaymentEntryDto = BillPaymentEntryDto;
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ description: 'The id of the bill', example: 1 }),
    __metadata("design:type", Number)
], BillPaymentEntryDto.prototype, "billId", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The payment amount of the bill payment',
        example: 100,
    }),
    __metadata("design:type", Number)
], BillPaymentEntryDto.prototype, "paymentAmount", void 0);
class CommandBillPaymentDTO {
}
exports.CommandBillPaymentDTO = CommandBillPaymentDTO;
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ description: 'The id of the vendor', example: 1 }),
    __metadata("design:type", Number)
], CommandBillPaymentDTO.prototype, "vendorId", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The amount of the bill payment',
        example: 100,
    }),
    __metadata("design:type", Number)
], CommandBillPaymentDTO.prototype, "amount", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ description: 'The id of the payment account', example: 1 }),
    __metadata("design:type", Number)
], CommandBillPaymentDTO.prototype, "paymentAccountId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The payment number of the bill payment',
        example: '123456',
    }),
    __metadata("design:type", String)
], CommandBillPaymentDTO.prototype, "paymentNumber", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The payment date of the bill payment',
        example: '2021-01-01',
    }),
    __metadata("design:type", Object)
], CommandBillPaymentDTO.prototype, "paymentDate", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The exchange rate of the bill payment',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandBillPaymentDTO.prototype, "exchangeRate", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The statement of the bill payment',
        example: '123456',
    }),
    __metadata("design:type", String)
], CommandBillPaymentDTO.prototype, "statement", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => BillPaymentEntryDto),
    (0, swagger_1.ApiProperty)({
        description: 'The entries of the bill payment',
        example: [
            {
                billId: 1,
                paymentAmount: 100,
            },
        ],
    }),
    __metadata("design:type", Array)
], CommandBillPaymentDTO.prototype, "entries", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ description: 'The id of the branch', example: 1 }),
    __metadata("design:type", Number)
], CommandBillPaymentDTO.prototype, "branchId", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => Attachment_dto_1.AttachmentLinkDto),
    (0, swagger_1.ApiProperty)({
        description: 'The attachments of the bill payment',
        example: [
            {
                id: 1,
                type: 'bill',
            },
        ],
    }),
    __metadata("design:type", Array)
], CommandBillPaymentDTO.prototype, "attachments", void 0);
class CreateBillPaymentDto extends CommandBillPaymentDTO {
}
exports.CreateBillPaymentDto = CreateBillPaymentDto;
class EditBillPaymentDto extends CommandBillPaymentDTO {
}
exports.EditBillPaymentDto = EditBillPaymentDto;
//# sourceMappingURL=BillPayment.dto.js.map