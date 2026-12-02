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
exports.VendorResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
class VendorResponseDto {
}
exports.VendorResponseDto = VendorResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'Vendor id.' }),
    __metadata("design:type", Number)
], VendorResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1500.0 }),
    __metadata("design:type", Number)
], VendorResponseDto.prototype, "balance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'USD' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1000.0 }),
    __metadata("design:type", Number)
], VendorResponseDto.prototype, "openingBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-01' }),
    (0, class_transformer_1.Type)(() => Date),
    __metadata("design:type", Date)
], VendorResponseDto.prototype, "openingBalanceAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1.0 }),
    __metadata("design:type", Number)
], VendorResponseDto.prototype, "openingBalanceExchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 1 }),
    __metadata("design:type", Number)
], VendorResponseDto.prototype, "openingBalanceBranchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'Mr.' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "salutation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'John' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'Doe' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "lastName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'Acme Corporation' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "companyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'John Doe - Acme Corporation' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'john.doe@acme.com' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '+1 (555) 123-4567' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "workPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '+1 (555) 987-6543' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "personalPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'https://www.acme.com' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "website", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '123 Business Ave' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "billingAddress1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'Suite 100' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "billingAddress2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'New York' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "billingAddressCity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'United States' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "billingAddressCountry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'billing@acme.com' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "billingAddressEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '10001' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "billingAddressPostcode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '+1 (555) 111-2222' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "billingAddressPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'NY' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "billingAddressState", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '456 Shipping St' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "shippingAddress1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'Unit 200' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "shippingAddress2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'Los Angeles' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "shippingAddressCity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'United States' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "shippingAddressCountry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'shipping@acme.com' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "shippingAddressEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '90001' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "shippingAddressPostcode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '+1 (555) 333-4444' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "shippingAddressPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'CA' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "shippingAddressState", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Important supplier with regular monthly orders' }),
    __metadata("design:type", String)
], VendorResponseDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], VendorResponseDto.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-01T00:00:00Z' }),
    (0, class_transformer_1.Type)(() => Date),
    __metadata("design:type", Date)
], VendorResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-01T00:00:00Z' }),
    (0, class_transformer_1.Type)(() => Date),
    __metadata("design:type", Date)
], VendorResponseDto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1000.0 }),
    __metadata("design:type", Number)
], VendorResponseDto.prototype, "localOpeningBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1500.0 }),
    __metadata("design:type", Number)
], VendorResponseDto.prototype, "closingBalance", void 0);
//# sourceMappingURL=VendorResponse.dto.js.map