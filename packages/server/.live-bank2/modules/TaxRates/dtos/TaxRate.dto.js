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
exports.EditTaxRateDto = exports.CreateTaxRateDto = exports.CommandTaxRateDto = void 0;
const Validators_1 = require("../../../common/decorators/Validators");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class CommandTaxRateDto {
}
exports.CommandTaxRateDto = CommandTaxRateDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ description: 'The name of the tax rate.', example: 'VAT' }),
    __metadata("design:type", String)
], CommandTaxRateDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ description: 'The code of the tax rate.', example: 'VAT' }),
    __metadata("design:type", String)
], CommandTaxRateDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The rate of the tax rate.',
        example: 10,
    }),
    __metadata("design:type", Number)
], CommandTaxRateDto.prototype, "rate", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The description of the tax rate.',
        example: 'VAT',
    }),
    __metadata("design:type", String)
], CommandTaxRateDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ?? false),
    (0, swagger_1.ApiProperty)({
        description: 'Whether the tax is non-recoverable.',
        example: false,
    }),
    __metadata("design:type", Boolean)
], CommandTaxRateDto.prototype, "isNonRecoverable", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ?? false),
    (0, swagger_1.ApiProperty)({
        description: 'Whether the tax is compound.',
        example: false,
    }),
    __metadata("design:type", Boolean)
], CommandTaxRateDto.prototype, "isCompound", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value ?? false),
    (0, swagger_1.ApiProperty)({
        description: 'Whether the tax rate is active.',
        example: false,
    }),
    __metadata("design:type", Boolean)
], CommandTaxRateDto.prototype, "active", void 0);
class CreateTaxRateDto extends CommandTaxRateDto {
}
exports.CreateTaxRateDto = CreateTaxRateDto;
class EditTaxRateDto extends CommandTaxRateDto {
}
exports.EditTaxRateDto = EditTaxRateDto;
//# sourceMappingURL=TaxRate.dto.js.map