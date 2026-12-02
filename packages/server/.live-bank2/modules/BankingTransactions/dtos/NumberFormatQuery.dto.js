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
exports.NumberFormatQueryDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const parse_boolean_1 = require("../../../utils/parse-boolean");
class NumberFormatQueryDto {
}
exports.NumberFormatQueryDto = NumberFormatQueryDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Number of decimal places to display',
        example: 2,
    }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], NumberFormatQueryDto.prototype, "precision", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to divide the number by 1000',
        example: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], NumberFormatQueryDto.prototype, "divideOn1000", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to show zero values',
        example: true,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], NumberFormatQueryDto.prototype, "showZero", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to show negative amounts in red',
        example: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], NumberFormatQueryDto.prototype, "showInRed", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'How to format money values',
        example: 'total',
        enum: ['total', 'always', 'none'],
    }),
    (0, class_validator_1.IsEnum)(['total', 'always', 'none']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], NumberFormatQueryDto.prototype, "formatMoney", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'How to format negative numbers',
        example: 'parentheses',
        enum: ['parentheses', 'mines'],
    }),
    (0, class_validator_1.IsEnum)(['parentheses', 'mines']),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], NumberFormatQueryDto.prototype, "negativeFormat", void 0);
//# sourceMappingURL=NumberFormatQuery.dto.js.map