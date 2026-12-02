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
exports.CreateVendorDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const ContactAddress_dto_1 = require("../../Customers/dtos/ContactAddress.dto");
const Validators_1 = require("../../../common/decorators/Validators");
class CreateVendorDto extends ContactAddress_dto_1.ContactAddressDto {
}
exports.CreateVendorDto = CreateVendorDto;
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor opening balance' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, Validators_1.ToNumber)(),
    __metadata("design:type", Number)
], CreateVendorDto.prototype, "openingBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Vendor opening balance exchange rate',
        default: 1,
    }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0.01),
    (0, Validators_1.ToNumber)(),
    __metadata("design:type", Number)
], CreateVendorDto.prototype, "openingBalanceExchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Date of the opening balance (required when openingBalance is provided)',
    }),
    (0, class_validator_1.ValidateIf)((o) => o.openingBalance != null),
    (0, class_validator_1.IsNotEmpty)({
        message: 'openingBalanceAt is required when openingBalance is provided',
    }),
    (0, class_validator_1.IsISO8601)(),
    __metadata("design:type", Date)
], CreateVendorDto.prototype, "openingBalanceAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Branch ID for the opening balance',
    }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, Validators_1.ToNumber)(),
    __metadata("design:type", Number)
], CreateVendorDto.prototype, "openingBalanceBranchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Currency code for the vendor' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateVendorDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor salutation' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateVendorDto.prototype, "salutation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor first name' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateVendorDto.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor last name' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateVendorDto.prototype, "lastName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor company name' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateVendorDto.prototype, "companyName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor display name' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateVendorDto.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor website' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateVendorDto.prototype, "website", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor email address' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], CreateVendorDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor work phone number' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateVendorDto.prototype, "workPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, description: 'Vendor personal phone number' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateVendorDto.prototype, "personalPhone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Additional notes about the vendor',
    }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateVendorDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Whether the vendor is active',
        default: true,
    }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateVendorDto.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Vendor code',
        example: 'VEND-001',
    }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateVendorDto.prototype, "code", void 0);
//# sourceMappingURL=CreateVendor.dto.js.map