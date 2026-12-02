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
exports.ItemResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const Items_constants_1 = require("../Items.constants");
class ItemResponseDto {
}
exports.ItemResponseDto = ItemResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the item',
        example: 1,
    }),
    __metadata("design:type", Number)
], ItemResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The name of the item',
        example: 'Ergonomic Office Chair Model X-2000',
    }),
    __metadata("design:type", String)
], ItemResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The type of the item',
        enum: ['service', 'non-inventory', 'inventory'],
        example: 'inventory',
    }),
    __metadata("design:type", String)
], ItemResponseDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted type of the item',
        example: 'Inventory Item',
    }),
    __metadata("design:type", String)
], ItemResponseDto.prototype, "typeFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The item code/SKU',
        example: 'CHAIR-X2000',
        required: false,
    }),
    __metadata("design:type", String)
], ItemResponseDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unit of measure the item is measured in',
        enum: [...Items_constants_1.ITEM_UNITS],
        default: Items_constants_1.DEFAULT_ITEM_UNIT,
        example: 'kg',
    }),
    __metadata("design:type", String)
], ItemResponseDto.prototype, "unit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the item can be sold',
        example: true,
    }),
    __metadata("design:type", Boolean)
], ItemResponseDto.prototype, "sellable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the item can be purchased',
        example: true,
    }),
    __metadata("design:type", Boolean)
], ItemResponseDto.prototype, "purchasable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The selling price of the item',
        example: 399.99,
        required: false,
    }),
    __metadata("design:type", Number)
], ItemResponseDto.prototype, "sellPrice", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted selling price of the item',
        example: '$399.99',
        required: false,
    }),
    __metadata("design:type", String)
], ItemResponseDto.prototype, "sellPriceFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The cost price of the item',
        example: 299.99,
        required: false,
    }),
    __metadata("design:type", Number)
], ItemResponseDto.prototype, "costPrice", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted cost price of the item',
        example: '$299.99',
        required: false,
    }),
    __metadata("design:type", String)
], ItemResponseDto.prototype, "costPriceFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The currency code of the item',
        example: 'USD',
    }),
    __metadata("design:type", String)
], ItemResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the cost account',
        example: 1001,
        required: false,
    }),
    __metadata("design:type", Number)
], ItemResponseDto.prototype, "costAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The cost account details',
        required: false,
    }),
    __metadata("design:type", Object)
], ItemResponseDto.prototype, "costAccount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the inventory account',
        example: 3001,
        required: false,
    }),
    __metadata("design:type", Number)
], ItemResponseDto.prototype, "inventoryAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The inventory account details',
        required: false,
    }),
    __metadata("design:type", Object)
], ItemResponseDto.prototype, "inventoryAccount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the sell account',
        example: 2001,
        required: false,
    }),
    __metadata("design:type", Number)
], ItemResponseDto.prototype, "sellAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The sell account details',
        required: false,
    }),
    __metadata("design:type", Object)
], ItemResponseDto.prototype, "sellAccount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the item category',
        example: 5,
        required: false,
    }),
    __metadata("design:type", Number)
], ItemResponseDto.prototype, "categoryId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The category details',
        required: false,
    }),
    __metadata("design:type", Object)
], ItemResponseDto.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The description shown on sales documents',
        example: 'Premium ergonomic office chair with adjustable height and lumbar support',
        required: false,
    }),
    __metadata("design:type", String)
], ItemResponseDto.prototype, "sellDescription", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The description shown on purchase documents',
        example: 'Ergonomic office chair - Model X-2000 with standard features',
        required: false,
    }),
    __metadata("design:type", String)
], ItemResponseDto.prototype, "purchaseDescription", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The quantity of the item in stock (for inventory items)',
        example: 50,
        required: false,
    }),
    __metadata("design:type", Number)
], ItemResponseDto.prototype, "quantityOnHand", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The stock level at which the item should be reordered (for inventory items)',
        example: 10,
        required: false,
    }),
    __metadata("design:type", Number)
], ItemResponseDto.prototype, "reorderPoint", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Additional notes about the item',
        example: 'Available in black, gray, and navy colors. 5-year warranty included.',
        required: false,
    }),
    __metadata("design:type", String)
], ItemResponseDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the item is active',
        example: true,
    }),
    __metadata("design:type", Boolean)
], ItemResponseDto.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the tax rate applied to sales',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], ItemResponseDto.prototype, "sellTaxRateId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The tax rate details for sales',
        required: false,
    }),
    __metadata("design:type", Object)
], ItemResponseDto.prototype, "sellTaxRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the tax rate applied to purchases',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], ItemResponseDto.prototype, "purchaseTaxRateId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The tax rate details for purchases',
        required: false,
    }),
    __metadata("design:type", Object)
], ItemResponseDto.prototype, "purchaseTaxRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The warehouse quantities for the item',
        type: 'array',
        required: false,
    }),
    __metadata("design:type", Array)
], ItemResponseDto.prototype, "itemWarehouses", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the item was created',
        example: '2024-03-20T10:00:00Z',
    }),
    __metadata("design:type", Date)
], ItemResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the item was last updated',
        example: '2024-03-20T10:00:00Z',
    }),
    __metadata("design:type", Date)
], ItemResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=itemResponse.dto.js.map