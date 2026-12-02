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
exports.BankAccountsQueryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const Validators_1 = require("../../../common/decorators/Validators");
const DynamicFilter_types_1 = require("../../DynamicListing/DynamicFilter/DynamicFilter.types");
const parse_boolean_1 = require("../../../utils/parse-boolean");
class BankAccountsQueryDto {
}
exports.BankAccountsQueryDto = BankAccountsQueryDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Custom view ID',
        type: Number,
        example: 1,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], BankAccountsQueryDto.prototype, "customViewId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Filter roles array',
        type: Array,
        isArray: true,
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], BankAccountsQueryDto.prototype, "filterRoles", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Column to sort by',
        type: String,
        example: 'created_at',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BankAccountsQueryDto.prototype, "columnSortBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Sort order',
        enum: DynamicFilter_types_1.ISortOrder,
        example: DynamicFilter_types_1.ISortOrder.DESC,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(DynamicFilter_types_1.ISortOrder),
    __metadata("design:type", String)
], BankAccountsQueryDto.prototype, "sortOrder", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Stringified filter roles',
        type: String,
        example: '{"fieldKey":"status","value":"active"}',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BankAccountsQueryDto.prototype, "stringifiedFilterRoles", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Search keyword',
        type: String,
        example: 'bank account',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BankAccountsQueryDto.prototype, "searchKeyword", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'View slug',
        type: String,
        example: 'active-accounts',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], BankAccountsQueryDto.prototype, "viewSlug", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Page number',
        type: Number,
        example: 1,
        minimum: 1,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], BankAccountsQueryDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Page size',
        type: Number,
        example: 25,
        minimum: 1,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], BankAccountsQueryDto.prototype, "pageSize", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Include inactive accounts',
        type: Boolean,
        example: false,
        default: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], BankAccountsQueryDto.prototype, "inactiveMode", void 0);
//# sourceMappingURL=BankAccountsQuery.dto.js.map