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
exports.CreditNoteRefundDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const Validators_1 = require("../../../common/decorators/Validators");
const class_validator_1 = require("class-validator");
const class_validator_2 = require("class-validator");
class CreditNoteRefundDto {
}
exports.CreditNoteRefundDto = CreditNoteRefundDto;
__decorate([
    (0, class_validator_2.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the from account',
        example: 1,
    }),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the from account',
        example: 1,
    }),
    __metadata("design:type", Number)
], CreditNoteRefundDto.prototype, "fromAccountId", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_2.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The amount of the credit note refund',
        example: 100,
    }),
    __metadata("design:type", Number)
], CreditNoteRefundDto.prototype, "amount", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_2.IsNumber)(),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsPositive)(),
    (0, swagger_1.ApiProperty)({
        description: 'The exchange rate of the credit note refund',
        example: 1,
    }),
    __metadata("design:type", Number)
], CreditNoteRefundDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The reference number of the credit note refund',
        example: '123456',
    }),
    __metadata("design:type", String)
], CreditNoteRefundDto.prototype, "referenceNo", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The description of the credit note refund',
        example: 'Credit note refund',
    }),
    __metadata("design:type", String)
], CreditNoteRefundDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The date of the credit note refund',
        example: '2021-01-01',
    }),
    __metadata("design:type", Date)
], CreditNoteRefundDto.prototype, "date", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_2.IsNumber)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the branch',
        example: 1,
    }),
    __metadata("design:type", Number)
], CreditNoteRefundDto.prototype, "branchId", void 0);
//# sourceMappingURL=CreditNoteRefund.dto.js.map