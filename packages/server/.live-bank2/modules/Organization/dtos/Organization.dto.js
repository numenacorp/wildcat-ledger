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
exports.UpdateOrganizationDto = exports.BuildOrganizationDto = exports.OrganizationAddressDto = void 0;
const momentTz = require("moment-timezone");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const constants_1 = require("../Organization/constants");
const Organization_constants_1 = require("../Organization.constants");
const swagger_1 = require("@nestjs/swagger");
class OrganizationAddressDto {
}
exports.OrganizationAddressDto = OrganizationAddressDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '123 Main St' }),
    __metadata("design:type", String)
], OrganizationAddressDto.prototype, "address1", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'Suite 100' }),
    __metadata("design:type", String)
], OrganizationAddressDto.prototype, "address2", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '10001' }),
    __metadata("design:type", String)
], OrganizationAddressDto.prototype, "postalCode", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'New York' }),
    __metadata("design:type", String)
], OrganizationAddressDto.prototype, "city", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ example: 'NY' }),
    __metadata("design:type", String)
], OrganizationAddressDto.prototype, "stateProvince", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ example: '+1-555-123-4567' }),
    __metadata("design:type", String)
], OrganizationAddressDto.prototype, "phone", void 0);
class BuildOrganizationDto {
}
exports.BuildOrganizationDto = BuildOrganizationDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'Organization name',
        example: 'Acme Inc.',
    }),
    __metadata("design:type", String)
], BuildOrganizationDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Industry of the organization',
        example: 'Technology',
    }),
    __metadata("design:type", String)
], BuildOrganizationDto.prototype, "industry", void 0);
__decorate([
    (0, class_validator_1.IsISO31661Alpha2)(),
    (0, swagger_1.ApiProperty)({
        description: 'Country location in ISO 3166-1 alpha-2 format',
        example: 'US',
    }),
    __metadata("design:type", String)
], BuildOrganizationDto.prototype, "location", void 0);
__decorate([
    (0, class_validator_1.IsISO4217CurrencyCode)(),
    (0, swagger_1.ApiProperty)({
        description: 'Base currency in ISO 4217 format',
        example: 'USD',
    }),
    __metadata("design:type", String)
], BuildOrganizationDto.prototype, "baseCurrency", void 0);
__decorate([
    (0, class_validator_1.IsIn)(momentTz.tz.names()),
    (0, swagger_1.ApiProperty)({
        description: 'Timezone of the organization',
        example: 'America/New_York',
    }),
    __metadata("design:type", String)
], BuildOrganizationDto.prototype, "timezone", void 0);
__decorate([
    (0, class_validator_1.IsIn)(constants_1.MONTHS),
    (0, swagger_1.ApiProperty)({
        description: 'Starting month of fiscal year',
        example: 'January',
    }),
    __metadata("design:type", String)
], BuildOrganizationDto.prototype, "fiscalYear", void 0);
__decorate([
    (0, class_validator_1.IsIn)(Organization_constants_1.ACCEPTED_LOCALES),
    (0, swagger_1.ApiProperty)({
        description: 'Language/locale of the organization',
        example: 'en-US',
    }),
    __metadata("design:type", String)
], BuildOrganizationDto.prototype, "language", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(Organization_constants_1.DATE_FORMATS),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Date format used by the organization',
        example: 'MM/DD/YYYY',
    }),
    __metadata("design:type", String)
], BuildOrganizationDto.prototype, "dateFormat", void 0);
class UpdateOrganizationDto {
}
exports.UpdateOrganizationDto = UpdateOrganizationDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Organization name',
        example: 'Acme Inc.',
    }),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Industry of the organization',
        example: 'Technology',
    }),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "industry", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsISO31661Alpha2)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Country location in ISO 3166-1 alpha-2 format',
        example: 'US',
    }),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "location", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsISO4217CurrencyCode)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Base currency in ISO 4217 format',
        example: 'USD',
    }),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "baseCurrency", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(momentTz.tz.names()),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Timezone of the organization',
        example: 'America/New_York',
    }),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "timezone", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(constants_1.MONTHS),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Starting month of fiscal year',
        example: 'January',
    }),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "fiscalYear", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(Organization_constants_1.ACCEPTED_LOCALES),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Language/locale of the organization',
        example: 'en-US',
    }),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "language", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(Organization_constants_1.DATE_FORMATS),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Date format used by the organization',
        example: 'MM/DD/YYYY',
    }),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "dateFormat", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => OrganizationAddressDto),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Organization address details',
        type: () => OrganizationAddressDto,
    }),
    __metadata("design:type", OrganizationAddressDto)
], UpdateOrganizationDto.prototype, "address", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsHexColor)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Primary brand color in hex format',
        example: '#4285F4',
    }),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "primaryColor", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Logo file key reference',
        example: 'organizations/acme-logo-123456.png',
    }),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "logoKey", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Organization tax identification number',
        example: '12-3456789',
    }),
    __metadata("design:type", String)
], UpdateOrganizationDto.prototype, "taxNumber", void 0);
//# sourceMappingURL=Organization.dto.js.map