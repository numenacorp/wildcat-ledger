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
exports.ManualJournalEntryTrackingCategoryResponseDto = exports.TrackingCategoryOptionSummaryResponseDto = exports.TrackingCategorySummaryResponseDto = exports.TrackingCategoryResponseDto = exports.TrackingCategoryOptionResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const TrackingCategory_types_1 = require("../types/TrackingCategory.types");
class TrackingCategoryOptionResponseDto {
}
exports.TrackingCategoryOptionResponseDto = TrackingCategoryOptionResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Option ID', example: 1 }),
    __metadata("design:type", Number)
], TrackingCategoryOptionResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tracking category ID', example: 1 }),
    __metadata("design:type", Number)
], TrackingCategoryOptionResponseDto.prototype, "categoryId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Option name', example: 'North Store' }),
    __metadata("design:type", String)
], TrackingCategoryOptionResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the option is active', example: true }),
    __metadata("design:type", Boolean)
], TrackingCategoryOptionResponseDto.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Created date' }),
    __metadata("design:type", Date)
], TrackingCategoryOptionResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Updated date' }),
    __metadata("design:type", Date)
], TrackingCategoryOptionResponseDto.prototype, "updatedAt", void 0);
class TrackingCategoryResponseDto {
}
exports.TrackingCategoryResponseDto = TrackingCategoryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tracking category ID', example: 1 }),
    __metadata("design:type", Number)
], TrackingCategoryResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Category name', example: 'Location' }),
    __metadata("design:type", String)
], TrackingCategoryResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Category description',
        example: 'Tracks the business location of transactions',
    }),
    __metadata("design:type", String)
], TrackingCategoryResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the category is active', example: true }),
    __metadata("design:type", Boolean)
], TrackingCategoryResponseDto.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Modules where the tracking category is available',
        enum: TrackingCategory_types_1.TrackingCategoryModule,
        isArray: true,
    }),
    __metadata("design:type", Array)
], TrackingCategoryResponseDto.prototype, "modules", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Tracking options',
        type: [TrackingCategoryOptionResponseDto],
    }),
    __metadata("design:type", Array)
], TrackingCategoryResponseDto.prototype, "options", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Created date' }),
    __metadata("design:type", Date)
], TrackingCategoryResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Updated date' }),
    __metadata("design:type", Date)
], TrackingCategoryResponseDto.prototype, "updatedAt", void 0);
class TrackingCategorySummaryResponseDto {
}
exports.TrackingCategorySummaryResponseDto = TrackingCategorySummaryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tracking category ID', example: 1 }),
    __metadata("design:type", Number)
], TrackingCategorySummaryResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Category name', example: 'Location' }),
    __metadata("design:type", String)
], TrackingCategorySummaryResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the category is active', example: true }),
    __metadata("design:type", Boolean)
], TrackingCategorySummaryResponseDto.prototype, "active", void 0);
class TrackingCategoryOptionSummaryResponseDto {
}
exports.TrackingCategoryOptionSummaryResponseDto = TrackingCategoryOptionSummaryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Option ID', example: 1 }),
    __metadata("design:type", Number)
], TrackingCategoryOptionSummaryResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tracking category ID', example: 1 }),
    __metadata("design:type", Number)
], TrackingCategoryOptionSummaryResponseDto.prototype, "categoryId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Option name', example: 'North Store' }),
    __metadata("design:type", String)
], TrackingCategoryOptionSummaryResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the option is active', example: true }),
    __metadata("design:type", Boolean)
], TrackingCategoryOptionSummaryResponseDto.prototype, "active", void 0);
class ManualJournalEntryTrackingCategoryResponseDto {
}
exports.ManualJournalEntryTrackingCategoryResponseDto = ManualJournalEntryTrackingCategoryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tracking category ID', example: 1 }),
    __metadata("design:type", Number)
], ManualJournalEntryTrackingCategoryResponseDto.prototype, "categoryId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tracking category option ID', example: 2 }),
    __metadata("design:type", Number)
], ManualJournalEntryTrackingCategoryResponseDto.prototype, "optionId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Tracking category details',
        type: TrackingCategorySummaryResponseDto,
    }),
    __metadata("design:type", TrackingCategorySummaryResponseDto)
], ManualJournalEntryTrackingCategoryResponseDto.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Tracking category option details',
        type: TrackingCategoryOptionSummaryResponseDto,
    }),
    __metadata("design:type", TrackingCategoryOptionSummaryResponseDto)
], ManualJournalEntryTrackingCategoryResponseDto.prototype, "option", void 0);
//# sourceMappingURL=TrackingCategoryResponse.dto.js.map