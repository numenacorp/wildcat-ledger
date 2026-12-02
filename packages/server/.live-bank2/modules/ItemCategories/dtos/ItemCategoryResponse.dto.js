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
exports.ItemCategoryResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class ItemCategoryResponseDto {
}
exports.ItemCategoryResponseDto = ItemCategoryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The unique identifier of the item category',
    }),
    __metadata("design:type", Number)
], ItemCategoryResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Electronics',
        description: 'The name of the item category',
    }),
    __metadata("design:type", String)
], ItemCategoryResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Electronic devices and accessories',
        description: 'The description of the item category',
        required: false,
    }),
    __metadata("design:type", String)
], ItemCategoryResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The cost account ID',
        required: false,
    }),
    __metadata("design:type", Number)
], ItemCategoryResponseDto.prototype, "costAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The sell account ID',
        required: false,
    }),
    __metadata("design:type", Number)
], ItemCategoryResponseDto.prototype, "sellAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The inventory account ID',
        required: false,
    }),
    __metadata("design:type", Number)
], ItemCategoryResponseDto.prototype, "inventoryAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'FIFO',
        description: 'The cost method',
        required: false,
    }),
    __metadata("design:type", String)
], ItemCategoryResponseDto.prototype, "costMethod", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The user ID who created the category',
    }),
    __metadata("design:type", Number)
], ItemCategoryResponseDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2024-03-20T10:00:00Z',
        description: 'The creation date of the category',
    }),
    __metadata("design:type", Date)
], ItemCategoryResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2024-03-20T10:00:00Z',
        description: 'The last update date of the category',
    }),
    __metadata("design:type", Date)
], ItemCategoryResponseDto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 5,
        description: 'The number of items in this category',
    }),
    __metadata("design:type", Number)
], ItemCategoryResponseDto.prototype, "count", void 0);
//# sourceMappingURL=ItemCategoryResponse.dto.js.map