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
exports.DynamicFilterQueryDto = void 0;
const Validators_1 = require("../../../common/decorators/Validators");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const DynamicFilter_types_1 = require("../DynamicFilter/DynamicFilter.types");
class DynamicFilterQueryDto {
}
exports.DynamicFilterQueryDto = DynamicFilterQueryDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Page number (1-based)', type: Number }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, Validators_1.ToNumber)(),
    __metadata("design:type", Number)
], DynamicFilterQueryDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Page size', type: Number }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, Validators_1.ToNumber)(),
    __metadata("design:type", Number)
], DynamicFilterQueryDto.prototype, "pageSize", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Custom view ID', type: Number }),
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    __metadata("design:type", Number)
], DynamicFilterQueryDto.prototype, "customViewId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Filter roles', type: Array }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], DynamicFilterQueryDto.prototype, "filterRoles", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Column to sort by', type: String }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DynamicFilterQueryDto.prototype, "columnSortBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Sort order (asc/desc)', type: String }),
    (0, class_validator_1.IsIn)(['ASC', 'DESC', 'asc', 'desc']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], DynamicFilterQueryDto.prototype, "sortOrder", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Stringified filter roles',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], DynamicFilterQueryDto.prototype, "stringifiedFilterRoles", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Search keyword', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], DynamicFilterQueryDto.prototype, "searchKeyword", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'View slug', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], DynamicFilterQueryDto.prototype, "viewSlug", void 0);
//# sourceMappingURL=DynamicFilterQuery.dto.js.map