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
exports.InventoryAdjustmentEntryResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const ItemLink_dto_1 = require("../../Items/dtos/ItemLink.dto");
class InventoryAdjustmentEntryResponseDto {
}
exports.InventoryAdjustmentEntryResponseDto = InventoryAdjustmentEntryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the inventory adjustment entry',
        example: 1,
    }),
    __metadata("design:type", Number)
], InventoryAdjustmentEntryResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the inventory adjustment',
        example: 1,
    }),
    __metadata("design:type", Number)
], InventoryAdjustmentEntryResponseDto.prototype, "adjustmentId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The index of the entry',
        example: 1,
    }),
    __metadata("design:type", Number)
], InventoryAdjustmentEntryResponseDto.prototype, "index", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The id of the item',
        example: 1,
    }),
    __metadata("design:type", Number)
], InventoryAdjustmentEntryResponseDto.prototype, "itemId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The quantity of the entry',
        example: 10,
    }),
    __metadata("design:type", Number)
], InventoryAdjustmentEntryResponseDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The cost of the entry',
        example: 100,
    }),
    __metadata("design:type", Number)
], InventoryAdjustmentEntryResponseDto.prototype, "cost", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The value of the entry',
        example: 1000,
    }),
    __metadata("design:type", Number)
], InventoryAdjustmentEntryResponseDto.prototype, "value", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The nested item summary',
        type: ItemLink_dto_1.ItemLinkDto,
        required: false,
    }),
    __metadata("design:type", ItemLink_dto_1.ItemLinkDto)
], InventoryAdjustmentEntryResponseDto.prototype, "item", void 0);
//# sourceMappingURL=InventoryAdjustmentEntryResponse.dto.js.map