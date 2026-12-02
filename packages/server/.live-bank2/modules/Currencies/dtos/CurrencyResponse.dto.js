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
exports.CurrencyResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class CurrencyResponseDto {
}
exports.CurrencyResponseDto = CurrencyResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the currency',
        example: 1,
    }),
    __metadata("design:type", Number)
], CurrencyResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The name of the currency',
        example: 'US Dollar',
    }),
    __metadata("design:type", String)
], CurrencyResponseDto.prototype, "currencyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The code of the currency',
        example: 'USD',
    }),
    __metadata("design:type", String)
], CurrencyResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The sign/symbol of the currency',
        example: '$',
    }),
    __metadata("design:type", String)
], CurrencyResponseDto.prototype, "currencySign", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether this is the base currency for the organization',
        example: true,
    }),
    __metadata("design:type", Boolean)
], CurrencyResponseDto.prototype, "isBaseCurrency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The creation timestamp',
        example: '2024-03-20T10:00:00Z',
    }),
    __metadata("design:type", Date)
], CurrencyResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The last update timestamp',
        example: '2024-03-20T10:00:00Z',
    }),
    __metadata("design:type", Date)
], CurrencyResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=CurrencyResponse.dto.js.map