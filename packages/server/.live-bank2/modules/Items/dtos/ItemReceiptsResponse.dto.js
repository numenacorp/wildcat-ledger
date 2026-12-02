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
exports.ItemReceiptsResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
let ItemReceiptsResponseDto = class ItemReceiptsResponseDto {
};
exports.ItemReceiptsResponseDto = ItemReceiptsResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 123,
        description: 'The unique identifier of the receipt.',
    }),
    __metadata("design:type", Number)
], ItemReceiptsResponseDto.prototype, "receiptId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'RCPT-2024-001', description: 'The receipt number.' }),
    __metadata("design:type", String)
], ItemReceiptsResponseDto.prototype, "receipNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'REF-2024-001',
        description: 'The reference number for the receipt.',
    }),
    __metadata("design:type", String)
], ItemReceiptsResponseDto.prototype, "referenceNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2024-06-01',
        description: 'The date of the receipt.',
    }),
    __metadata("design:type", String)
], ItemReceiptsResponseDto.prototype, "receiptDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '01/06/2024',
        description: 'The formatted date of the receipt.',
    }),
    __metadata("design:type", String)
], ItemReceiptsResponseDto.prototype, "formattedReceiptDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1000, description: 'The amount for the receipt.' }),
    __metadata("design:type", Number)
], ItemReceiptsResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '$1,000.00',
        description: 'The formatted amount for the receipt.',
    }),
    __metadata("design:type", String)
], ItemReceiptsResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 10,
        description: 'The quantity of items in the receipt.',
    }),
    __metadata("design:type", Number)
], ItemReceiptsResponseDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '10',
        description: 'The formatted quantity of items in the receipt.',
    }),
    __metadata("design:type", String)
], ItemReceiptsResponseDto.prototype, "formattedQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 100,
        description: 'The rate per item in the receipt.',
    }),
    __metadata("design:type", Number)
], ItemReceiptsResponseDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '$100.00',
        description: 'The formatted rate per item in the receipt.',
    }),
    __metadata("design:type", String)
], ItemReceiptsResponseDto.prototype, "formattedRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'John Doe',
        description: 'The display name of the customer.',
    }),
    __metadata("design:type", String)
], ItemReceiptsResponseDto.prototype, "customerDisplayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'USD',
        description: 'The currency code of the customer.',
    }),
    __metadata("design:type", String)
], ItemReceiptsResponseDto.prototype, "customerCurrencyCode", void 0);
exports.ItemReceiptsResponseDto = ItemReceiptsResponseDto = __decorate([
    (0, swagger_1.ApiExtraModels)()
], ItemReceiptsResponseDto);
//# sourceMappingURL=ItemReceiptsResponse.dto.js.map