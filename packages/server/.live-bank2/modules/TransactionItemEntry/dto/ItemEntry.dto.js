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
exports.ItemEntryDto = void 0;
const Validators_1 = require("../../../common/decorators/Validators");
const Discount_1 = require("../../../common/types/Discount");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const ItemLink_dto_1 = require("../../Items/dtos/ItemLink.dto");
class ItemEntryDto {
    constructor() {
        this.discountType = Discount_1.DiscountType.Percentage;
    }
}
exports.ItemEntryDto = ItemEntryDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The index of the item entry',
        example: 1,
    }),
    __metadata("design:type", Number)
], ItemEntryDto.prototype, "index", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the item',
        example: 1,
    }),
    __metadata("design:type", Number)
], ItemEntryDto.prototype, "itemId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The nested item summary',
        type: ItemLink_dto_1.ItemLinkDto,
        required: false,
    }),
    __metadata("design:type", ItemLink_dto_1.ItemLinkDto)
], ItemEntryDto.prototype, "item", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The rate of the item entry',
        example: 1,
    }),
    __metadata("design:type", Number)
], ItemEntryDto.prototype, "rate", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The quantity of the item entry',
        example: 1,
    }),
    __metadata("design:type", Number)
], ItemEntryDto.prototype, "quantity", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    (0, Validators_1.ToNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The discount of the item entry',
        example: 1,
    }),
    __metadata("design:type", Number)
], ItemEntryDto.prototype, "discount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(Discount_1.DiscountType),
    (0, swagger_1.ApiProperty)({
        description: 'The type of the discount',
        example: Discount_1.DiscountType.Percentage,
    }),
    __metadata("design:type", String)
], ItemEntryDto.prototype, "discountType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The description of the item entry',
        example: 'This is a description',
    }),
    __metadata("design:type", String)
], ItemEntryDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The tax code of the item entry',
        example: '123456',
    }),
    __metadata("design:type", String)
], ItemEntryDto.prototype, "taxCode", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({
        description: 'The tax rate id of the item entry',
        example: 1,
    }),
    __metadata("design:type", Number)
], ItemEntryDto.prototype, "taxRateId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({
        description: 'The warehouse id of the item entry',
        example: 1,
    }),
    __metadata("design:type", Number)
], ItemEntryDto.prototype, "warehouseId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({
        description: 'The project id of the item entry',
        example: 1,
    }),
    __metadata("design:type", Number)
], ItemEntryDto.prototype, "projectId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({
        description: 'The project ref id of the item entry',
        example: 1,
    }),
    __metadata("design:type", Number)
], ItemEntryDto.prototype, "projectRefId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['TASK', 'BILL', 'EXPENSE']),
    (0, swagger_1.ApiProperty)({
        description: 'The project ref type of the item entry',
        example: 'TASK',
    }),
    __metadata("design:type", String)
], ItemEntryDto.prototype, "projectRefType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The project ref invoiced amount of the item entry',
        example: 100,
    }),
    __metadata("design:type", Number)
], ItemEntryDto.prototype, "projectRefInvoicedAmount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({
        description: 'The sell account id of the item entry',
        example: 1020,
    }),
    __metadata("design:type", Number)
], ItemEntryDto.prototype, "sellAccountId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({
        description: 'The cost account id of the item entry',
        example: 1021,
    }),
    __metadata("design:type", Number)
], ItemEntryDto.prototype, "costAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The computed amount of the item entry (quantity * rate)',
        example: 100,
        required: false,
    }),
    __metadata("design:type", Number)
], ItemEntryDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted quantity of the item entry',
        example: '12',
        required: false,
    }),
    __metadata("design:type", String)
], ItemEntryDto.prototype, "quantityFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted rate of the item entry',
        example: '$10.00',
        required: false,
    }),
    __metadata("design:type", String)
], ItemEntryDto.prototype, "rateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted discount amount of the item entry',
        example: '$2.00',
        required: false,
    }),
    __metadata("design:type", String)
], ItemEntryDto.prototype, "discountFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted total of the item entry',
        example: '$118.00',
        required: false,
    }),
    __metadata("design:type", String)
], ItemEntryDto.prototype, "totalFormatted", void 0);
//# sourceMappingURL=ItemEntry.dto.js.map