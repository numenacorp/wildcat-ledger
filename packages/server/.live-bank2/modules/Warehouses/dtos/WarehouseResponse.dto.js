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
exports.WarehouseResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class WarehouseResponseDto {
}
exports.WarehouseResponseDto = WarehouseResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the warehouse',
        example: 1,
    }),
    __metadata("design:type", Number)
], WarehouseResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The name of the warehouse',
        example: 'Main Warehouse',
    }),
    __metadata("design:type", String)
], WarehouseResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique code identifier for the warehouse',
        example: 'WH-001',
    }),
    __metadata("design:type", String)
], WarehouseResponseDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The city where the warehouse is located',
        example: 'New York',
    }),
    __metadata("design:type", String)
], WarehouseResponseDto.prototype, "city", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The country where the warehouse is located',
        example: 'United States',
    }),
    __metadata("design:type", String)
], WarehouseResponseDto.prototype, "country", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The full address of the warehouse',
        example: '123 Warehouse Street, New York, NY 10001',
    }),
    __metadata("design:type", String)
], WarehouseResponseDto.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Indicates if this is the primary warehouse',
        example: true,
    }),
    __metadata("design:type", Boolean)
], WarehouseResponseDto.prototype, "primary", void 0);
//# sourceMappingURL=WarehouseResponse.dto.js.map