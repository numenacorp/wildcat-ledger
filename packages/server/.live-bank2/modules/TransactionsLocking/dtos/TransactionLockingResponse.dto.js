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
exports.TransactionLockingResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class TransactionLockingResponseDto {
}
exports.TransactionLockingResponseDto = TransactionLockingResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Indicates whether transaction locking is enabled',
        example: true,
    }),
    __metadata("design:type", Boolean)
], TransactionLockingResponseDto.prototype, "isEnabled", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Indicates whether partial unlock is enabled',
        example: false,
    }),
    __metadata("design:type", Boolean)
], TransactionLockingResponseDto.prototype, "isPartialUnlock", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The date until which transactions are locked',
        example: '2024-12-31',
    }),
    __metadata("design:type", Date)
], TransactionLockingResponseDto.prototype, "lockToDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The start date of the unlock period',
        example: '2025-01-01',
    }),
    __metadata("design:type", String)
], TransactionLockingResponseDto.prototype, "unlockFromDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The end date of the unlock period',
        example: '2025-01-31',
    }),
    __metadata("design:type", String)
], TransactionLockingResponseDto.prototype, "unlockToDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The reason for locking transactions',
        example: 'Year-end closing',
    }),
    __metadata("design:type", String)
], TransactionLockingResponseDto.prototype, "lockReason", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The reason for unlocking transactions',
        example: 'New fiscal year',
    }),
    __metadata("design:type", String)
], TransactionLockingResponseDto.prototype, "unlockReason", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The reason for partial unlock of transactions',
        example: 'Special adjustment period',
    }),
    __metadata("design:type", String)
], TransactionLockingResponseDto.prototype, "partialUnlockReason", void 0);
//# sourceMappingURL=TransactionLockingResponse.dto.js.map