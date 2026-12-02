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
exports.SaleEstimateMailStateResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class AddressItemDto {
}
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], AddressItemDto.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], AddressItemDto.prototype, "mail", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Boolean)
], AddressItemDto.prototype, "primary", void 0);
class SaleEstimateEntryMailDto {
}
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateEntryMailDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], SaleEstimateEntryMailDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], SaleEstimateEntryMailDto.prototype, "unitPrice", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateEntryMailDto.prototype, "unitPriceFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], SaleEstimateEntryMailDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateEntryMailDto.prototype, "totalFormatted", void 0);
class SaleEstimateMailStateResponseDto {
}
exports.SaleEstimateMailStateResponseDto = SaleEstimateMailStateResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String] }),
    __metadata("design:type", Array)
], SaleEstimateMailStateResponseDto.prototype, "from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String] }),
    __metadata("design:type", Array)
], SaleEstimateMailStateResponseDto.prototype, "to", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [String] }),
    __metadata("design:type", Array)
], SaleEstimateMailStateResponseDto.prototype, "cc", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: [String] }),
    __metadata("design:type", Array)
], SaleEstimateMailStateResponseDto.prototype, "bcc", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "subject", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "message", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Object)
], SaleEstimateMailStateResponseDto.prototype, "formatArgs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [AddressItemDto] }),
    __metadata("design:type", Array)
], SaleEstimateMailStateResponseDto.prototype, "toOptions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [AddressItemDto] }),
    __metadata("design:type", Array)
], SaleEstimateMailStateResponseDto.prototype, "fromOptions", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Boolean)
], SaleEstimateMailStateResponseDto.prototype, "attachEstimate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "estimateDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "estimateDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "expirationDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "expirationDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], SaleEstimateMailStateResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "totalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], SaleEstimateMailStateResponseDto.prototype, "subtotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "subtotalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], SaleEstimateMailStateResponseDto.prototype, "discountAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "discountAmountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], SaleEstimateMailStateResponseDto.prototype, "discountPercentage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "discountPercentageFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "discountLabel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], SaleEstimateMailStateResponseDto.prototype, "adjustment", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "adjustmentFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "estimateNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [SaleEstimateEntryMailDto] }),
    __metadata("design:type", Array)
], SaleEstimateMailStateResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "companyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "companyLogoUri", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "primaryColor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], SaleEstimateMailStateResponseDto.prototype, "customerName", void 0);
//# sourceMappingURL=SaleEstimateMailStateResponse.dto.js.map