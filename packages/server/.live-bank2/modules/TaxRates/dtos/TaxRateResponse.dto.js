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
exports.TaxRateResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class TaxRateResponseDto {
}
exports.TaxRateResponseDto = TaxRateResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the tax rate',
        example: 1,
    }),
    __metadata("design:type", Number)
], TaxRateResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The name of the tax rate',
        example: 'VAT',
    }),
    __metadata("design:type", String)
], TaxRateResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted name of the tax rate including the rate percentage',
        example: 'VAT [10%]',
    }),
    __metadata("design:type", String)
], TaxRateResponseDto.prototype, "nameFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The code of the tax rate',
        example: 'VAT',
    }),
    __metadata("design:type", String)
], TaxRateResponseDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The rate of the tax rate as a decimal number',
        example: 10,
    }),
    __metadata("design:type", Number)
], TaxRateResponseDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted rate of the tax rate with percentage symbol',
        example: '10%',
    }),
    __metadata("design:type", String)
], TaxRateResponseDto.prototype, "rateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The description of the tax rate',
        example: 'Value Added Tax',
        required: false,
    }),
    __metadata("design:type", String)
], TaxRateResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the tax is non-recoverable',
        example: false,
    }),
    __metadata("design:type", Boolean)
], TaxRateResponseDto.prototype, "isNonRecoverable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the tax is compound',
        example: false,
    }),
    __metadata("design:type", Boolean)
], TaxRateResponseDto.prototype, "isCompound", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the tax rate is active',
        example: true,
    }),
    __metadata("design:type", Boolean)
], TaxRateResponseDto.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the tax rate was created',
        example: '2024-03-20T10:00:00Z',
    }),
    __metadata("design:type", Date)
], TaxRateResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the tax rate was last updated',
        example: '2024-03-20T10:00:00Z',
    }),
    __metadata("design:type", Date)
], TaxRateResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=TaxRateResponse.dto.js.map