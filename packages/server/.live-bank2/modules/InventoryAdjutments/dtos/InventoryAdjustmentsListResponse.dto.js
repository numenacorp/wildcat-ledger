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
exports.InventoryAdjustmentsListResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const InventoryAdjustmentResponse_dto_1 = require("./InventoryAdjustmentResponse.dto");
class InventoryAdjustmentsPaginationDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], InventoryAdjustmentsPaginationDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 12 }),
    __metadata("design:type", Number)
], InventoryAdjustmentsPaginationDto.prototype, "pageSize", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 42 }),
    __metadata("design:type", Number)
], InventoryAdjustmentsPaginationDto.prototype, "total", void 0);
class InventoryAdjustmentsListResponseDto {
}
exports.InventoryAdjustmentsListResponseDto = InventoryAdjustmentsListResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [InventoryAdjustmentResponse_dto_1.InventoryAdjustmentResponseDto] }),
    __metadata("design:type", Array)
], InventoryAdjustmentsListResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: InventoryAdjustmentsPaginationDto }),
    __metadata("design:type", InventoryAdjustmentsPaginationDto)
], InventoryAdjustmentsListResponseDto.prototype, "pagination", void 0);
//# sourceMappingURL=InventoryAdjustmentsListResponse.dto.js.map