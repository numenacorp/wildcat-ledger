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
exports.PurchasesByItemsQueryDto = void 0;
const class_validator_1 = require("class-validator");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const class_transformer_1 = require("class-transformer");
const parse_boolean_1 = require("../../../../utils/parse-boolean");
const swagger_1 = require("@nestjs/swagger");
class PurchasesByItemsQueryDto {
}
exports.PurchasesByItemsQueryDto = PurchasesByItemsQueryDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Start date for the purchases by items report',
        example: '2024-01-01',
        type: String,
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], PurchasesByItemsQueryDto.prototype, "fromDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'End date for the purchases by items report',
        example: '2024-01-31',
        type: String,
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], PurchasesByItemsQueryDto.prototype, "toDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Array of item IDs to filter the purchases report',
        type: [Number],
        example: [1, 2, 3],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Array)
], PurchasesByItemsQueryDto.prototype, "itemsIds", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], PurchasesByItemsQueryDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to exclude items with no transactions',
        example: false,
        type: Boolean,
        default: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], PurchasesByItemsQueryDto.prototype, "noneTransactions", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to include only active items',
        example: false,
        type: Boolean,
        default: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], PurchasesByItemsQueryDto.prototype, "onlyActive", void 0);
//# sourceMappingURL=PurchasesByItemsQuery.dto.js.map