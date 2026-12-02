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
exports.ItemWarehousesResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class ItemWarehousesResponseDto {
}
exports.ItemWarehousesResponseDto = ItemWarehousesResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The unique identifier of the warehouse.',
    }),
    __metadata("design:type", Number)
], ItemWarehousesResponseDto.prototype, "warehouseId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Main Warehouse',
        description: 'The name of the warehouse.',
    }),
    __metadata("design:type", String)
], ItemWarehousesResponseDto.prototype, "warehouseName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'WH-001',
        description: 'The code of the warehouse.',
    }),
    __metadata("design:type", String)
], ItemWarehousesResponseDto.prototype, "warehouseCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 150,
        description: 'The quantity on hand of the item in the warehouse.',
    }),
    __metadata("design:type", Number)
], ItemWarehousesResponseDto.prototype, "quantityOnHand", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '150',
        description: 'The formatted quantity on hand of the item in the warehouse.',
    }),
    __metadata("design:type", String)
], ItemWarehousesResponseDto.prototype, "quantityOnHandFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 150,
        description: 'The quantity available for sale in the warehouse.',
    }),
    __metadata("design:type", Number)
], ItemWarehousesResponseDto.prototype, "availableForSale", void 0);
//# sourceMappingURL=ItemWarehousesResponse.dto.js.map