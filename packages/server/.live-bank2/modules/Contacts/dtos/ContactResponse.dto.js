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
exports.ContactResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class ContactResponseDto {
}
exports.ContactResponseDto = ContactResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], ContactResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'customer', enum: ['customer', 'vendor'] }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "contactService", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'customer', enum: ['customer', 'vendor'] }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "contactType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'John Doe' }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 250.5 }),
    __metadata("design:type", Number)
], ContactResponseDto.prototype, "balance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'USD' }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 250.5, required: false, nullable: true }),
    __metadata("design:type", Number)
], ContactResponseDto.prototype, "openingBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-15', required: false, nullable: true }),
    __metadata("design:type", Date)
], ContactResponseDto.prototype, "openingBalanceAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Mr.', required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "salutation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'John', required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Doe', required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "lastName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Acme Inc.', required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "companyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'john@acme.com', required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '+1 555 0100', required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "workPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '+1 555 0101', required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "personalPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'https://acme.com', required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "website", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "billingAddress1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "billingAddress2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "billingAddressCity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "billingAddressCountry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "billingAddressEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "billingAddressPostcode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "billingAddressPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "billingAddressState", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "shippingAddress1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "shippingAddress2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "shippingAddressCity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "shippingAddressCountry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "shippingAddressEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "shippingAddressPostcode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "shippingAddressPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "shippingAddressState", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Internal note', required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], ContactResponseDto.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Customer', required: false }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "formattedContactService", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'debit', required: false, nullable: true }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "contactNormal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 250.5, required: false }),
    __metadata("design:type", Number)
], ContactResponseDto.prototype, "closingBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '$250.50', required: false }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "formattedBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '$250.50', required: false }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "formattedOpeningBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-15', required: false }),
    __metadata("design:type", String)
], ContactResponseDto.prototype, "formattedOpeningBalanceAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-15T00:00:00Z', required: false }),
    __metadata("design:type", Date)
], ContactResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-15T00:00:00Z', required: false }),
    __metadata("design:type", Date)
], ContactResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=ContactResponse.dto.js.map