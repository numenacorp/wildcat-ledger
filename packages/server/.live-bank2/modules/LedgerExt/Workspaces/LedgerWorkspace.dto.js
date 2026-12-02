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
exports.LedgerWorkspaceResponseDto = exports.UpdateLedgerWorkspaceDto = exports.CreateLedgerWorkspaceDto = exports.WorkspaceChartAccountDto = exports.CHART_MAX_ACCOUNTS = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const momentTz = require("moment-timezone");
const swagger_1 = require("@nestjs/swagger");
const StrictDto_1 = require("../../../common/decorators/StrictDto");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const LedgerWorkspaces_constants_1 = require("./LedgerWorkspaces.constants");
exports.CHART_MAX_ACCOUNTS = 2000;
let WorkspaceChartAccountDto = class WorkspaceChartAccountDto {
};
exports.WorkspaceChartAccountDto = WorkspaceChartAccountDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The account number', example: '1810' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(60),
    __metadata("design:type", String)
], WorkspaceChartAccountDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The name shown for the account' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], WorkspaceChartAccountDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The account type key', example: 'fixed-asset' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], WorkspaceChartAccountDto.prototype, "accountType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The code of the parent account',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(60),
    __metadata("design:type", String)
], WorkspaceChartAccountDto.prototype, "parentCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The slug of a predefined account this entry stands for, in place of creating a second one',
        required: false,
        example: 'retained-earnings',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WorkspaceChartAccountDto.prototype, "slug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Marks the entry as the heading of its root type, which groups accounts and takes no postings',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], WorkspaceChartAccountDto.prototype, "typeRoot", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(65535),
    __metadata("design:type", String)
], WorkspaceChartAccountDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Free-form data kept with the account',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], WorkspaceChartAccountDto.prototype, "metadata", void 0);
exports.WorkspaceChartAccountDto = WorkspaceChartAccountDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], WorkspaceChartAccountDto);
let CreateLedgerWorkspaceDto = class CreateLedgerWorkspaceDto {
};
exports.CreateLedgerWorkspaceDto = CreateLedgerWorkspaceDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: "The caller's own id of the workspace" }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], CreateLedgerWorkspaceDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The name of the organization' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateLedgerWorkspaceDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'US' }),
    (0, class_validator_1.IsISO31661Alpha2)(),
    __metadata("design:type", String)
], CreateLedgerWorkspaceDto.prototype, "country", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'USD' }),
    (0, class_validator_1.IsISO4217CurrencyCode)(),
    __metadata("design:type", String)
], CreateLedgerWorkspaceDto.prototype, "baseCurrency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'America/Chicago' }),
    (0, class_validator_1.IsIn)(momentTz.tz.names()),
    __metadata("design:type", String)
], CreateLedgerWorkspaceDto.prototype, "timezone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: LedgerWorkspaces_constants_1.ReportingBasis, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(Object.values(LedgerWorkspaces_constants_1.ReportingBasis)),
    __metadata("design:type", String)
], CreateLedgerWorkspaceDto.prototype, "reportingBasis", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The instant the books start, as an ISO-8601 timestamp',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateLedgerWorkspaceDto.prototype, "booksStartOn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The first month of the fiscal year, 1 for January. January when none is sent',
        required: false,
        minimum: 1,
        maximum: 12,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(12),
    __metadata("design:type", Number)
], CreateLedgerWorkspaceDto.prototype, "fiscalYearStartMonth", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The chart of accounts to create. Without one, the default chart is used.',
        type: [WorkspaceChartAccountDto],
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(exports.CHART_MAX_ACCOUNTS),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => WorkspaceChartAccountDto),
    __metadata("design:type", Array)
], CreateLedgerWorkspaceDto.prototype, "accounts", void 0);
exports.CreateLedgerWorkspaceDto = CreateLedgerWorkspaceDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], CreateLedgerWorkspaceDto);
let UpdateLedgerWorkspaceDto = class UpdateLedgerWorkspaceDto {
};
exports.UpdateLedgerWorkspaceDto = UpdateLedgerWorkspaceDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The instant the books start, as an ISO-8601 timestamp',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateLedgerWorkspaceDto.prototype, "booksStartOn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: LedgerWorkspaces_constants_1.ReportingBasis, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(Object.values(LedgerWorkspaces_constants_1.ReportingBasis)),
    __metadata("design:type", String)
], UpdateLedgerWorkspaceDto.prototype, "reportingBasis", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The first month of the fiscal year, 1 for January. January when none is sent',
        required: false,
        minimum: 1,
        maximum: 12,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(12),
    __metadata("design:type", Number)
], UpdateLedgerWorkspaceDto.prototype, "fiscalYearStartMonth", void 0);
exports.UpdateLedgerWorkspaceDto = UpdateLedgerWorkspaceDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], UpdateLedgerWorkspaceDto);
class LedgerWorkspaceResponseDto {
}
exports.LedgerWorkspaceResponseDto = LedgerWorkspaceResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The id of the workspace' }),
    __metadata("design:type", Number)
], LedgerWorkspaceResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The value of the `organization-id` header for calls under it',
    }),
    __metadata("design:type", String)
], LedgerWorkspaceResponseDto.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], LedgerWorkspaceResponseDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], LedgerWorkspaceResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], LedgerWorkspaceResponseDto.prototype, "country", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], LedgerWorkspaceResponseDto.prototype, "baseCurrency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], LedgerWorkspaceResponseDto.prototype, "timezone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: LedgerWorkspaces_constants_1.ReportingBasis }),
    __metadata("design:type", String)
], LedgerWorkspaceResponseDto.prototype, "reportingBasis", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    __metadata("design:type", String)
], LedgerWorkspaceResponseDto.prototype, "booksStartOn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The first month of the fiscal year, 1 to 12' }),
    __metadata("design:type", Number)
], LedgerWorkspaceResponseDto.prototype, "fiscalYearStartMonth", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    __metadata("design:type", String)
], LedgerWorkspaceResponseDto.prototype, "inactiveAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['building', 'ready', 'failed'] }),
    __metadata("design:type", String)
], LedgerWorkspaceResponseDto.prototype, "status", void 0);
//# sourceMappingURL=LedgerWorkspace.dto.js.map