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
exports.EditVendorDto = void 0;
const ContactAddress_dto_1 = require("../../Customers/dtos/ContactAddress.dto");
const class_validator_1 = require("class-validator");
const Validators_1 = require("../../../common/decorators/Validators");
const swagger_1 = require("@nestjs/swagger");
class EditVendorDto extends ContactAddress_dto_1.ContactAddressDto {
}
exports.EditVendorDto = EditVendorDto;
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor salutation' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EditVendorDto.prototype, "salutation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor first name' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EditVendorDto.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor last name' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EditVendorDto.prototype, "lastName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor company name' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EditVendorDto.prototype, "companyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor display name' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EditVendorDto.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor website' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EditVendorDto.prototype, "website", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor email address' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], EditVendorDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor work phone number' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EditVendorDto.prototype, "workPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor personal phone number' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EditVendorDto.prototype, "personalPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Additional notes about the vendor',
    }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EditVendorDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Whether the vendor is active' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EditVendorDto.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor code' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EditVendorDto.prototype, "code", void 0);
//# sourceMappingURL=EditVendor.dto.js.map