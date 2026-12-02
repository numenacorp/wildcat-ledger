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
exports.GetCurrentOrganizationResponseDto = exports.OrganizationMetadataResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class OrganizationMetadataResponseDto {
}
exports.OrganizationMetadataResponseDto = OrganizationMetadataResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Internal numeric ID of the metadata',
        example: 1,
    }),
    __metadata("design:type", Number)
], OrganizationMetadataResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Tenant ID associated with the organization',
        example: 101,
    }),
    __metadata("design:type", Number)
], OrganizationMetadataResponseDto.prototype, "tenantId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Name of the organization',
        example: 'Acme Inc.',
    }),
    __metadata("design:type", String)
], OrganizationMetadataResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Industry of the organization',
        example: 'Technology',
    }),
    __metadata("design:type", String)
], OrganizationMetadataResponseDto.prototype, "industry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Location of the organization', example: 'US' }),
    __metadata("design:type", String)
], OrganizationMetadataResponseDto.prototype, "location", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Base currency in ISO 4217 format',
        example: 'USD',
    }),
    __metadata("design:type", String)
], OrganizationMetadataResponseDto.prototype, "baseCurrency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Language/locale of the organization',
        example: 'en-US',
    }),
    __metadata("design:type", String)
], OrganizationMetadataResponseDto.prototype, "language", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Timezone of the organization',
        example: 'America/New_York',
    }),
    __metadata("design:type", String)
], OrganizationMetadataResponseDto.prototype, "timezone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date format used by the organization',
        example: 'MM/DD/YYYY',
    }),
    __metadata("design:type", String)
], OrganizationMetadataResponseDto.prototype, "dateFormat", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Fiscal year of the organization',
        example: 'January',
    }),
    __metadata("design:type", String)
], OrganizationMetadataResponseDto.prototype, "fiscalYear", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Tax identification number',
        example: '12-3456789',
        nullable: true,
    }),
    __metadata("design:type", String)
], OrganizationMetadataResponseDto.prototype, "taxNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Primary brand color in hex format',
        example: '#4285F4',
        nullable: true,
    }),
    __metadata("design:type", String)
], OrganizationMetadataResponseDto.prototype, "primaryColor", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Logo file key reference',
        example: 'organizations/acme-logo-123456.png',
        nullable: true,
    }),
    __metadata("design:type", String)
], OrganizationMetadataResponseDto.prototype, "logoKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Logo URL (presigned or public) for display',
        example: 'https://...',
        nullable: true,
    }),
    __metadata("design:type", String)
], OrganizationMetadataResponseDto.prototype, "logoUri", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Organization address details',
        example: '123 Main St, New York, NY',
        nullable: true,
    }),
    __metadata("design:type", String)
], OrganizationMetadataResponseDto.prototype, "address", void 0);
class GetCurrentOrganizationResponseDto {
}
exports.GetCurrentOrganizationResponseDto = GetCurrentOrganizationResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Internal numeric ID of the organization',
        example: 1,
    }),
    __metadata("design:type", Number)
], GetCurrentOrganizationResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique string identifier for the organization',
        example: 'org_123456',
    }),
    __metadata("design:type", String)
], GetCurrentOrganizationResponseDto.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date when the organization was initialized',
        example: '2024-01-01T00:00:00.000Z',
    }),
    __metadata("design:type", Date)
], GetCurrentOrganizationResponseDto.prototype, "initializedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date when the organization was seeded',
        example: '2024-01-01T01:00:00.000Z',
    }),
    __metadata("design:type", Date)
], GetCurrentOrganizationResponseDto.prototype, "seededAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date when the organization was built',
        example: '2024-01-01T02:00:00.000Z',
    }),
    __metadata("design:type", Date)
], GetCurrentOrganizationResponseDto.prototype, "builtAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Database batch identifier, if any',
        example: 'batch_001',
        nullable: true,
    }),
    __metadata("design:type", String)
], GetCurrentOrganizationResponseDto.prototype, "databaseBatch", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Organization metadata',
        type: () => OrganizationMetadataResponseDto,
    }),
    __metadata("design:type", OrganizationMetadataResponseDto)
], GetCurrentOrganizationResponseDto.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the organization is ready',
        example: true,
    }),
    __metadata("design:type", Boolean)
], GetCurrentOrganizationResponseDto.prototype, "isReady", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether a build process is currently running',
        example: false,
    }),
    __metadata("design:type", Boolean)
], GetCurrentOrganizationResponseDto.prototype, "isBuildRunning", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether an upgrade process is currently running',
        example: false,
    }),
    __metadata("design:type", Boolean)
], GetCurrentOrganizationResponseDto.prototype, "isUpgradeRunning", void 0);
//# sourceMappingURL=GetCurrentOrganizationResponse.dto.js.map