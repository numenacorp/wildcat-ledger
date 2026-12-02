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
exports.ValidateBulkDeleteItemCategoriesResponseDto = exports.BulkDeleteItemCategoriesDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const parse_boolean_1 = require("../../../utils/parse-boolean");
class BulkDeleteItemCategoriesDto {
}
exports.BulkDeleteItemCategoriesDto = BulkDeleteItemCategoriesDto;
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayNotEmpty)(),
    (0, class_validator_1.IsInt)({ each: true }),
    (0, swagger_1.ApiProperty)({
        description: 'Array of item category IDs to delete',
        type: [Number],
        example: [1, 2, 3],
    }),
    __metadata("design:type", Array)
], BulkDeleteItemCategoriesDto.prototype, "ids", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value, obj }) => (0, parse_boolean_1.parseBoolean)(value ?? obj?.skip_undeletable, false)),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'When true, undeletable item categories will be skipped and only deletable ones removed.',
        type: Boolean,
        default: false,
    }),
    __metadata("design:type", Boolean)
], BulkDeleteItemCategoriesDto.prototype, "skipUndeletable", void 0);
class ValidateBulkDeleteItemCategoriesResponseDto {
}
exports.ValidateBulkDeleteItemCategoriesResponseDto = ValidateBulkDeleteItemCategoriesResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of item categories that can be deleted',
        example: 2,
    }),
    __metadata("design:type", Number)
], ValidateBulkDeleteItemCategoriesResponseDto.prototype, "deletableCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of item categories that cannot be deleted',
        example: 1,
    }),
    __metadata("design:type", Number)
], ValidateBulkDeleteItemCategoriesResponseDto.prototype, "nonDeletableCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'IDs of item categories that can be deleted',
        type: [Number],
        example: [1, 2],
    }),
    __metadata("design:type", Array)
], ValidateBulkDeleteItemCategoriesResponseDto.prototype, "deletableIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'IDs of item categories that cannot be deleted',
        type: [Number],
        example: [3],
    }),
    __metadata("design:type", Array)
], ValidateBulkDeleteItemCategoriesResponseDto.prototype, "nonDeletableIds", void 0);
//# sourceMappingURL=BulkDeleteItemCategories.dto.js.map