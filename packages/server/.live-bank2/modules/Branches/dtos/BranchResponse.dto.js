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
exports.BranchResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class BranchResponseDto {
}
exports.BranchResponseDto = BranchResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Branch ID',
        example: 1,
    }),
    __metadata("design:type", Number)
], BranchResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Branch name',
        example: 'Main Branch',
    }),
    __metadata("design:type", String)
], BranchResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Branch code',
        example: 'BR001',
    }),
    __metadata("design:type", String)
], BranchResponseDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Branch address',
        example: '123 Main Street',
    }),
    __metadata("design:type", String)
], BranchResponseDto.prototype, "address", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Branch city',
        example: 'New York',
    }),
    __metadata("design:type", String)
], BranchResponseDto.prototype, "city", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Branch country',
        example: 'USA',
    }),
    __metadata("design:type", String)
], BranchResponseDto.prototype, "country", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Branch phone number',
        example: '+1-555-123-4567',
    }),
    __metadata("design:type", String)
], BranchResponseDto.prototype, "phoneNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Branch email',
        example: 'branch@example.com',
    }),
    __metadata("design:type", String)
], BranchResponseDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Branch website',
        example: 'https://www.example.com/branch',
    }),
    __metadata("design:type", String)
], BranchResponseDto.prototype, "website", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether this is the primary branch',
        example: true,
    }),
    __metadata("design:type", Boolean)
], BranchResponseDto.prototype, "primary", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Creation timestamp',
        example: '2024-03-20T10:00:00Z',
    }),
    __metadata("design:type", Date)
], BranchResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Last update timestamp',
        example: '2024-03-20T10:00:00Z',
    }),
    __metadata("design:type", Date)
], BranchResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=BranchResponse.dto.js.map