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
exports.GetUncategorizedTransactionsQueryDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class GetUncategorizedTransactionsQueryDto {
}
exports.GetUncategorizedTransactionsQueryDto = GetUncategorizedTransactionsQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'Page number for pagination',
        required: false,
        type: Number,
        example: 1,
    }),
    __metadata("design:type", Number)
], GetUncategorizedTransactionsQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'Number of items per page',
        required: false,
        type: Number,
        example: 10,
    }),
    __metadata("design:type", Number)
], GetUncategorizedTransactionsQueryDto.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'Minimum date for filtering transactions',
        required: false,
        type: Date,
        example: '2023-01-01',
    }),
    __metadata("design:type", Date)
], GetUncategorizedTransactionsQueryDto.prototype, "minDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'Maximum date for filtering transactions',
        required: false,
        type: Date,
        example: '2023-12-31',
    }),
    __metadata("design:type", Date)
], GetUncategorizedTransactionsQueryDto.prototype, "maxDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'Minimum amount for filtering transactions',
        required: false,
        type: Number,
        example: 100,
    }),
    __metadata("design:type", Number)
], GetUncategorizedTransactionsQueryDto.prototype, "minAmount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'Maximum amount for filtering transactions',
        required: false,
        type: Number,
        example: 1000,
    }),
    __metadata("design:type", Number)
], GetUncategorizedTransactionsQueryDto.prototype, "maxAmount", void 0);
//# sourceMappingURL=GetUncategorizedTransactionsQuery.dto.js.map