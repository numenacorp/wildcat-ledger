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
exports.SaleInvoiceTaxEntryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class SaleInvoiceTaxEntryDto {
}
exports.SaleInvoiceTaxEntryDto = SaleInvoiceTaxEntryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the tax rate transaction',
        example: 1,
    }),
    __metadata("design:type", Number)
], SaleInvoiceTaxEntryDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The name of the tax rate',
        example: 'VAT',
    }),
    __metadata("design:type", String)
], SaleInvoiceTaxEntryDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The code of the tax rate',
        example: 'VAT-15',
    }),
    __metadata("design:type", String)
], SaleInvoiceTaxEntryDto.prototype, "taxRateCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The rate of the tax',
        example: 15,
    }),
    __metadata("design:type", Number)
], SaleInvoiceTaxEntryDto.prototype, "taxRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The id of the tax rate',
        example: 1,
    }),
    __metadata("design:type", Number)
], SaleInvoiceTaxEntryDto.prototype, "taxRateId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The computed tax amount',
        example: 150,
    }),
    __metadata("design:type", Number)
], SaleInvoiceTaxEntryDto.prototype, "taxRateAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted tax rate amount',
        example: '$150.00',
    }),
    __metadata("design:type", String)
], SaleInvoiceTaxEntryDto.prototype, "taxRateAmountFormatted", void 0);
//# sourceMappingURL=SaleInvoiceTaxEntry.dto.js.map