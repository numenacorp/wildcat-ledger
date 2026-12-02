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
exports.TrackingCategoryAssignmentDto = exports.EditTrackingCategoryDto = exports.CreateTrackingCategoryDto = exports.TrackingCategoryOptionDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const TrackingCategory_types_1 = require("../types/TrackingCategory.types");
class TrackingCategoryOptionDto {
}
exports.TrackingCategoryOptionDto = TrackingCategoryOptionDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Option ID (only provided when updating an existing option)',
        example: 1,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], TrackingCategoryOptionDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Option name', example: 'North Store' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], TrackingCategoryOptionDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether the option is active',
        example: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], TrackingCategoryOptionDto.prototype, "active", void 0);
class CreateTrackingCategoryDto {
}
exports.CreateTrackingCategoryDto = CreateTrackingCategoryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Category name', example: 'Location' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateTrackingCategoryDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Category description',
        example: 'Tracks the business location of transactions',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], CreateTrackingCategoryDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether the category is active',
        example: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreateTrackingCategoryDto.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Modules where the tracking category is available',
        enum: TrackingCategory_types_1.TrackingCategoryModule,
        isArray: true,
        example: [
            TrackingCategory_types_1.TrackingCategoryModule.SaleInvoices,
            TrackingCategory_types_1.TrackingCategoryModule.SaleEstimates,
        ],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayUnique)(),
    (0, class_validator_1.IsEnum)(TrackingCategory_types_1.TrackingCategoryModule, { each: true }),
    __metadata("design:type", Array)
], CreateTrackingCategoryDto.prototype, "modules", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Tracking options',
        type: [TrackingCategoryOptionDto],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => TrackingCategoryOptionDto),
    __metadata("design:type", Array)
], CreateTrackingCategoryDto.prototype, "options", void 0);
class EditTrackingCategoryDto {
}
exports.EditTrackingCategoryDto = EditTrackingCategoryDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Category name', example: 'Location' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], EditTrackingCategoryDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Category description',
        example: 'Tracks the business location of transactions',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], EditTrackingCategoryDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether the category is active',
        example: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], EditTrackingCategoryDto.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Modules where the tracking category is available',
        enum: TrackingCategory_types_1.TrackingCategoryModule,
        isArray: true,
        example: [
            TrackingCategory_types_1.TrackingCategoryModule.SaleInvoices,
            TrackingCategory_types_1.TrackingCategoryModule.SaleEstimates,
        ],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayUnique)(),
    (0, class_validator_1.IsEnum)(TrackingCategory_types_1.TrackingCategoryModule, { each: true }),
    __metadata("design:type", Array)
], EditTrackingCategoryDto.prototype, "modules", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Tracking options',
        type: [TrackingCategoryOptionDto],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => TrackingCategoryOptionDto),
    __metadata("design:type", Array)
], EditTrackingCategoryDto.prototype, "options", void 0);
class TrackingCategoryAssignmentDto {
}
exports.TrackingCategoryAssignmentDto = TrackingCategoryAssignmentDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tracking category ID', example: 1 }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], TrackingCategoryAssignmentDto.prototype, "categoryId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Tracking category option ID', example: 2 }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], TrackingCategoryAssignmentDto.prototype, "optionId", void 0);
//# sourceMappingURL=TrackingCategory.dto.js.map