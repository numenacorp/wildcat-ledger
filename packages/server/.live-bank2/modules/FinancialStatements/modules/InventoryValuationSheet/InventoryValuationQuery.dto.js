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
exports.InventoryValuationQueryDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const parse_boolean_1 = require("../../../../utils/parse-boolean");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const swagger_1 = require("@nestjs/swagger");
class InventoryValuationQueryDto {
}
exports.InventoryValuationQueryDto = InventoryValuationQueryDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'The date for which the inventory valuation is requested',
        example: '2024-01-01',
        type: String,
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], InventoryValuationQueryDto.prototype, "asDate", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], InventoryValuationQueryDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to exclude transactions',
        example: false,
        type: Boolean,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], InventoryValuationQueryDto.prototype, "noneTransactions", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to exclude zero values',
        example: false,
        type: Boolean,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], InventoryValuationQueryDto.prototype, "noneZero", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to include only active items',
        example: true,
        type: Boolean,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], InventoryValuationQueryDto.prototype, "onlyActive", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Array of item IDs to filter',
        example: [1, 2, 3],
        type: [Number],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], InventoryValuationQueryDto.prototype, "itemsIds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Array of warehouse IDs to filter',
        example: [10, 20],
        type: [Number],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], InventoryValuationQueryDto.prototype, "warehousesIds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Array of branch IDs to filter',
        example: [100, 200],
        type: [Number],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], InventoryValuationQueryDto.prototype, "branchesIds", void 0);
//# sourceMappingURL=InventoryValuationQuery.dto.js.map