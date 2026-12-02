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
exports.ContactAddressDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const Validators_1 = require("../../../common/decorators/Validators");
class ContactAddressDto {
}
exports.ContactAddressDto = ContactAddressDto;
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Billing address line 1' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "billingAddress1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Billing address line 2' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "billingAddress2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Billing address city' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "billingAddressCity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Billing address country' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "billingAddressCountry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Billing address email' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "billingAddressEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Billing address postcode' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "billingAddressPostcode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Billing address phone' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "billingAddressPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Billing address state' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "billingAddressState", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Shipping address line 1' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "shippingAddress1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Shipping address line 2' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "shippingAddress2", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Shipping address city' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "shippingAddressCity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Shipping address country' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "shippingAddressCountry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Shipping address email' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "shippingAddressEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Shipping address postcode' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "shippingAddressPostcode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Shipping address phone' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "shippingAddressPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Shipping address state' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ContactAddressDto.prototype, "shippingAddressState", void 0);
//# sourceMappingURL=ContactAddress.dto.js.map