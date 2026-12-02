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
exports.RefundVendorCreditDto = void 0;
const Validators_1 = require("../../../common/decorators/Validators");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_validator_2 = require("class-validator");
const class_validator_3 = require("class-validator");
class RefundVendorCreditDto {
}
exports.RefundVendorCreditDto = RefundVendorCreditDto;
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_3.IsNumber)(),
    (0, class_validator_3.IsNotEmpty)(),
    (0, class_validator_1.Min)(0),
    (0, swagger_1.ApiProperty)({
        description: 'The amount of the refund',
        example: 100,
    }),
    __metadata("design:type", Number)
], RefundVendorCreditDto.prototype, "amount", void 0);
__decorate([
    (0, class_validator_3.IsNumber)(),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.Min)(0),
    (0, swagger_1.ApiProperty)({
        description: 'The exchange rate of the refund',
        example: 1,
    }),
    __metadata("design:type", Number)
], RefundVendorCreditDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, class_validator_3.IsNumber)(),
    (0, class_validator_3.IsNotEmpty)(),
    (0, class_validator_3.IsPositive)(),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the deposit account',
        example: 1,
    }),
    __metadata("design:type", Number)
], RefundVendorCreditDto.prototype, "depositAccountId", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_2.IsString)(),
    (0, class_validator_3.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The description of the refund',
        example: 'Refund for vendor credit',
    }),
    __metadata("design:type", String)
], RefundVendorCreditDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_3.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The date of the refund',
        example: '2021-01-01',
    }),
    __metadata("design:type", Date)
], RefundVendorCreditDto.prototype, "date", void 0);
__decorate([
    (0, class_validator_3.IsNumber)(),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_3.IsPositive)(),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the branch',
        example: 1,
    }),
    __metadata("design:type", Number)
], RefundVendorCreditDto.prototype, "branchId", void 0);
//# sourceMappingURL=RefundVendorCredit.dto.js.map