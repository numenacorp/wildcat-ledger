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
exports.ItemBillsResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
let ItemBillsResponseDto = class ItemBillsResponseDto {
};
exports.ItemBillsResponseDto = ItemBillsResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 123,
        description: 'The unique identifier of the bill.',
    }),
    __metadata("design:type", Number)
], ItemBillsResponseDto.prototype, "billId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'BILL-2024-001',
        description: 'The bill number.',
    }),
    __metadata("design:type", String)
], ItemBillsResponseDto.prototype, "billNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'REF-2024-001',
        description: 'The reference number of the bill.',
    }),
    __metadata("design:type", String)
], ItemBillsResponseDto.prototype, "referenceNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2024-06-01',
        description: 'The date of the bill.',
    }),
    __metadata("design:type", String)
], ItemBillsResponseDto.prototype, "billDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '01/06/2024',
        description: 'The formatted date of the bill.',
    }),
    __metadata("design:type", String)
], ItemBillsResponseDto.prototype, "formattedBillDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2024-06-15',
        description: 'The due date of the bill.',
    }),
    __metadata("design:type", String)
], ItemBillsResponseDto.prototype, "billDueDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '15/06/2024',
        description: 'The formatted due date of the bill.',
    }),
    __metadata("design:type", String)
], ItemBillsResponseDto.prototype, "formattedBillDueDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1000,
        description: 'The amount of the bill item.',
    }),
    __metadata("design:type", Number)
], ItemBillsResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '$1,000.00',
        description: 'The formatted amount of the bill item.',
    }),
    __metadata("design:type", String)
], ItemBillsResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 5,
        description: 'The quantity of the item in the bill.',
    }),
    __metadata("design:type", Number)
], ItemBillsResponseDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '5',
        description: 'The formatted quantity of the item in the bill.',
    }),
    __metadata("design:type", String)
], ItemBillsResponseDto.prototype, "formattedQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 200,
        description: 'The rate of the item in the bill.',
    }),
    __metadata("design:type", Number)
], ItemBillsResponseDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '$200.00',
        description: 'The formatted rate of the item in the bill.',
    }),
    __metadata("design:type", String)
], ItemBillsResponseDto.prototype, "formattedRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Acme Vendor',
        description: 'The display name of the vendor.',
    }),
    __metadata("design:type", String)
], ItemBillsResponseDto.prototype, "vendorDisplayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'USD',
        description: 'The currency code of the vendor.',
    }),
    __metadata("design:type", String)
], ItemBillsResponseDto.prototype, "vendorCurrencyCode", void 0);
exports.ItemBillsResponseDto = ItemBillsResponseDto = __decorate([
    (0, swagger_1.ApiExtraModels)()
], ItemBillsResponseDto);
//# sourceMappingURL=ItemBillsResponse.dto.js.map