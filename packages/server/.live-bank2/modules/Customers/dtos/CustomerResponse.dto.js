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
exports.CustomerResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
class CustomerResponseDto {
}
exports.CustomerResponseDto = CustomerResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'Customer id.' }),
    __metadata("design:type", Number)
], CustomerResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1500.0 }),
    __metadata("design:type", Number)
], CustomerResponseDto.prototype, "balance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'USD' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1000.0 }),
    __metadata("design:type", Number)
], CustomerResponseDto.prototype, "openingBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-01' }),
    (0, class_transformer_1.Type)(() => Date),
    __metadata("design:type", Date)
], CustomerResponseDto.prototype, "openingBalanceAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1.0 }),
    __metadata("design:type", Number)
], CustomerResponseDto.prototype, "openingBalanceExchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 1 }),
    __metadata("design:type", Number)
], CustomerResponseDto.prototype, "openingBalanceBranchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'Mr.' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "salutation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'John' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'Doe' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "lastName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'Acme Corporation' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "companyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'John Doe - Acme Corporation' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'john.doe@acme.com' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '+1 (555) 123-4567' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "workPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '+1 (555) 987-6543' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "personalPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'https://www.acme.com' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "website", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '123 Business Ave' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "billingAddress1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'Suite 100' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "billingAddress2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'New York' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "billingAddressCity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'United States' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "billingAddressCountry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'billing@acme.com' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "billingAddressEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '10001' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "billingAddressPostcode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '+1 (555) 111-2222' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "billingAddressPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'NY' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "billingAddressState", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '456 Shipping St' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "shippingAddress1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'Unit 200' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "shippingAddress2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'Los Angeles' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "shippingAddressCity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'United States' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "shippingAddressCountry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'shipping@acme.com' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "shippingAddressEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '90001' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "shippingAddressPostcode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: '+1 (555) 333-4444' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "shippingAddressPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, example: 'CA' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "shippingAddressState", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Important client with regular monthly orders' }),
    __metadata("design:type", String)
], CustomerResponseDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], CustomerResponseDto.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-01T00:00:00Z' }),
    (0, class_transformer_1.Type)(() => Date),
    __metadata("design:type", Date)
], CustomerResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-01T00:00:00Z' }),
    (0, class_transformer_1.Type)(() => Date),
    __metadata("design:type", Date)
], CustomerResponseDto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1000.0 }),
    __metadata("design:type", Number)
], CustomerResponseDto.prototype, "localOpeningBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1500.0 }),
    __metadata("design:type", Number)
], CustomerResponseDto.prototype, "closingBalance", void 0);
//# sourceMappingURL=CustomerResponse.dto.js.map