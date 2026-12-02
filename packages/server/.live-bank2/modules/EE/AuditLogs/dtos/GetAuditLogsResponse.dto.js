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
exports.GetAuditLogsResponseDto = exports.AuditLogListItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class PaginationMetaDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100 }),
    __metadata("design:type", Number)
], PaginationMetaDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], PaginationMetaDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 20 }),
    __metadata("design:type", Number)
], PaginationMetaDto.prototype, "pageSize", void 0);
class AuditLogListItemDto {
}
exports.AuditLogListItemDto = AuditLogListItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], AuditLogListItemDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 5, required: false, nullable: true }),
    __metadata("design:type", Number)
], AuditLogListItemDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'John Doe', required: false, nullable: true }),
    __metadata("design:type", String)
], AuditLogListItemDto.prototype, "userName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'john@example.com', required: false, nullable: true }),
    __metadata("design:type", String)
], AuditLogListItemDto.prototype, "userEmail", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'created' }),
    __metadata("design:type", String)
], AuditLogListItemDto.prototype, "action", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'sale_invoice' }),
    __metadata("design:type", String)
], AuditLogListItemDto.prototype, "subject", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 42, required: false, nullable: true }),
    __metadata("design:type", Number)
], AuditLogListItemDto.prototype, "subjectId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        nullable: true,
        example: { invoiceNumber: 'INV-001' },
    }),
    __metadata("design:type", Object)
], AuditLogListItemDto.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Invoice INV-001 was created for $500.00' }),
    __metadata("design:type", String)
], AuditLogListItemDto.prototype, "summary", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '192.168.1.1', required: false, nullable: true }),
    __metadata("design:type", String)
], AuditLogListItemDto.prototype, "ip", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2025-04-12T18:30:00.000Z' }),
    __metadata("design:type", String)
], AuditLogListItemDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Apr 12, 2025 at 06:30 PM' }),
    __metadata("design:type", String)
], AuditLogListItemDto.prototype, "createdAtFormatted", void 0);
class GetAuditLogsResponseDto {
}
exports.GetAuditLogsResponseDto = GetAuditLogsResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [AuditLogListItemDto] }),
    __metadata("design:type", Array)
], GetAuditLogsResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: PaginationMetaDto }),
    __metadata("design:type", PaginationMetaDto)
], GetAuditLogsResponseDto.prototype, "pagination", void 0);
//# sourceMappingURL=GetAuditLogsResponse.dto.js.map