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
exports.WarehouseTransferResponseDto = exports.WarehouseTransferEntryResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
class WarehouseTransferEntryResponseDto {
}
exports.WarehouseTransferEntryResponseDto = WarehouseTransferEntryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the warehouse transfer entry',
        example: 1,
    }),
    __metadata("design:type", Number)
], WarehouseTransferEntryResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the item being transferred',
        example: 1,
    }),
    __metadata("design:type", Number)
], WarehouseTransferEntryResponseDto.prototype, "itemId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The quantity of items being transferred',
        example: 100,
    }),
    __metadata("design:type", Number)
], WarehouseTransferEntryResponseDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The cost per unit of the item',
        example: 10.5,
    }),
    __metadata("design:type", Number)
], WarehouseTransferEntryResponseDto.prototype, "cost", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The total cost of the transfer entry',
        example: 1050.0,
    }),
    __metadata("design:type", Number)
], WarehouseTransferEntryResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted quantity of items being transferred',
        example: '100.00',
    }),
    __metadata("design:type", String)
], WarehouseTransferEntryResponseDto.prototype, "formattedQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted cost per unit of the item',
        example: '$10.50',
    }),
    __metadata("design:type", String)
], WarehouseTransferEntryResponseDto.prototype, "formattedCost", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted total cost of the transfer entry',
        example: '$1,050.00',
    }),
    __metadata("design:type", String)
], WarehouseTransferEntryResponseDto.prototype, "formattedTotal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The item details',
        type: 'object',
    }),
    __metadata("design:type", Object)
], WarehouseTransferEntryResponseDto.prototype, "item", void 0);
class WarehouseTransferResponseDto {
}
exports.WarehouseTransferResponseDto = WarehouseTransferResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the warehouse transfer',
        example: 1,
    }),
    __metadata("design:type", Number)
], WarehouseTransferResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date of the warehouse transfer',
        example: '2024-03-20',
    }),
    __metadata("design:type", Date)
], WarehouseTransferResponseDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted date of the warehouse transfer',
        example: 'Mar 20, 2024',
    }),
    __metadata("design:type", String)
], WarehouseTransferResponseDto.prototype, "formattedDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The transaction number of the warehouse transfer',
        example: 'WT-2024-001',
    }),
    __metadata("design:type", String)
], WarehouseTransferResponseDto.prototype, "transactionNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the source warehouse',
        example: 1,
    }),
    __metadata("design:type", Number)
], WarehouseTransferResponseDto.prototype, "fromWarehouseId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the destination warehouse',
        example: 2,
    }),
    __metadata("design:type", Number)
], WarehouseTransferResponseDto.prototype, "toWarehouseId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the transfer was initiated',
        example: '2024-03-20',
    }),
    __metadata("design:type", Date)
], WarehouseTransferResponseDto.prototype, "transferInitiatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date when the transfer was delivered',
        example: '2024-03-21',
    }),
    __metadata("design:type", Date)
], WarehouseTransferResponseDto.prototype, "transferDeliveredAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the transfer has been initiated',
        example: true,
    }),
    __metadata("design:type", Boolean)
], WarehouseTransferResponseDto.prototype, "isInitiated", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the transfer has been completed',
        example: true,
    }),
    __metadata("design:type", Boolean)
], WarehouseTransferResponseDto.prototype, "isTransferred", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The source warehouse details',
        type: 'object',
    }),
    __metadata("design:type", Object)
], WarehouseTransferResponseDto.prototype, "fromWarehouse", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The destination warehouse details',
        type: 'object',
    }),
    __metadata("design:type", Object)
], WarehouseTransferResponseDto.prototype, "toWarehouse", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The entries of the warehouse transfer',
        type: [WarehouseTransferEntryResponseDto],
    }),
    (0, class_transformer_1.Type)(() => WarehouseTransferEntryResponseDto),
    __metadata("design:type", Array)
], WarehouseTransferResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The creation date of the warehouse transfer',
        example: '2024-03-20T09:00:00Z',
    }),
    __metadata("design:type", Date)
], WarehouseTransferResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The last update date of the warehouse transfer',
        example: '2024-03-21T15:00:00Z',
    }),
    __metadata("design:type", Date)
], WarehouseTransferResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=WarehouseTransferResponse.dto.js.map