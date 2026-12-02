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
exports.GetInventoryItemsCostResponseDto = exports.InventoryItemCostDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class InventoryItemCostDto {
}
exports.InventoryItemCostDto = InventoryItemCostDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Item ID' }),
    __metadata("design:type", Number)
], InventoryItemCostDto.prototype, "itemId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Valuation' }),
    __metadata("design:type", Number)
], InventoryItemCostDto.prototype, "valuation", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Quantity' }),
    __metadata("design:type", Number)
], InventoryItemCostDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Average cost' }),
    __metadata("design:type", Number)
], InventoryItemCostDto.prototype, "average", void 0);
class GetInventoryItemsCostResponseDto {
}
exports.GetInventoryItemsCostResponseDto = GetInventoryItemsCostResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [InventoryItemCostDto],
        description: 'List of item costs',
    }),
    __metadata("design:type", Array)
], GetInventoryItemsCostResponseDto.prototype, "costs", void 0);
//# sourceMappingURL=GetInventoryItemsCostResponse.dto.js.map