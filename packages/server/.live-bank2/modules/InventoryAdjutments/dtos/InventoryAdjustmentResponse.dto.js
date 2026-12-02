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
exports.InventoryAdjustmentResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const InventoryAdjustmentEntryResponse_dto_1 = require("./InventoryAdjustmentEntryResponse.dto");
class InventoryAdjustmentAccountDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the adjustment account',
        example: 100,
    }),
    __metadata("design:type", Number)
], InventoryAdjustmentAccountDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The name of the adjustment account',
        example: 'Inventory Adjustment',
    }),
    __metadata("design:type", String)
], InventoryAdjustmentAccountDto.prototype, "name", void 0);
class InventoryAdjustmentResponseDto {
}
exports.InventoryAdjustmentResponseDto = InventoryAdjustmentResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the inventory adjustment',
        example: 1,
    }),
    __metadata("design:type", Number)
], InventoryAdjustmentResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date of the inventory adjustment',
        example: '2024-03-20',
    }),
    __metadata("design:type", String)
], InventoryAdjustmentResponseDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The type of adjustment (increment or decrement)',
        enum: ['increment', 'decrement'],
        example: 'increment',
    }),
    __metadata("design:type", String)
], InventoryAdjustmentResponseDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted type of adjustment',
        example: 'inventory_adjustment.increment',
    }),
    __metadata("design:type", String)
], InventoryAdjustmentResponseDto.prototype, "formattedType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the adjustment account',
        example: 100,
    }),
    __metadata("design:type", Number)
], InventoryAdjustmentResponseDto.prototype, "adjustmentAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The nested adjustment account summary',
        type: InventoryAdjustmentAccountDto,
        required: false,
    }),
    __metadata("design:type", InventoryAdjustmentAccountDto)
], InventoryAdjustmentResponseDto.prototype, "adjustmentAccount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The reason for the adjustment',
        example: 'Stock count discrepancy',
    }),
    __metadata("design:type", String)
], InventoryAdjustmentResponseDto.prototype, "reason", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The reference number for the adjustment',
        example: 'IA-2024-001',
    }),
    __metadata("design:type", String)
], InventoryAdjustmentResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Additional description of the adjustment',
        example: 'Year-end inventory reconciliation',
        required: false,
    }),
    __metadata("design:type", String)
], InventoryAdjustmentResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the user who created the adjustment',
        example: 1,
    }),
    __metadata("design:type", Number)
], InventoryAdjustmentResponseDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the adjustment was published',
        example: '2024-03-20',
        required: false,
    }),
    __metadata("design:type", String)
], InventoryAdjustmentResponseDto.prototype, "publishedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: true,
        description: 'Whether the inventory adjustment is published',
    }),
    __metadata("design:type", Boolean)
], InventoryAdjustmentResponseDto.prototype, "isPublished", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the branch where the adjustment was made',
        example: 1,
    }),
    __metadata("design:type", Number)
], InventoryAdjustmentResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the warehouse where the adjustment was made',
        example: 1,
    }),
    __metadata("design:type", Number)
], InventoryAdjustmentResponseDto.prototype, "warehouseId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the adjustment was created',
        example: '2024-03-20T09:00:00Z',
    }),
    __metadata("design:type", String)
], InventoryAdjustmentResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The entries associated with this adjustment',
        type: InventoryAdjustmentEntryResponse_dto_1.InventoryAdjustmentEntryResponseDto,
        isArray: true,
    }),
    __metadata("design:type", Array)
], InventoryAdjustmentResponseDto.prototype, "entries", void 0);
//# sourceMappingURL=InventoryAdjustmentResponse.dto.js.map