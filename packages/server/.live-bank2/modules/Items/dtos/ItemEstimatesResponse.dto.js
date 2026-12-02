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
exports.ItemEstimatesResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const swagger_2 = require("@nestjs/swagger");
let ItemEstimatesResponseDto = class ItemEstimatesResponseDto {
};
exports.ItemEstimatesResponseDto = ItemEstimatesResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 123,
        description: 'The unique identifier of the estimate.',
    }),
    __metadata("design:type", Number)
], ItemEstimatesResponseDto.prototype, "estimateId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'EST-2024-001', description: 'The estimate number.' }),
    __metadata("design:type", String)
], ItemEstimatesResponseDto.prototype, "estimateNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'REF-2024-001',
        description: 'The reference number for the estimate.',
    }),
    __metadata("design:type", String)
], ItemEstimatesResponseDto.prototype, "referenceNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2024-06-01',
        description: 'The date of the estimate.',
    }),
    __metadata("design:type", String)
], ItemEstimatesResponseDto.prototype, "estimateDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '01/06/2024',
        description: 'The formatted estimate date.',
    }),
    __metadata("design:type", String)
], ItemEstimatesResponseDto.prototype, "formattedEstimateDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1000, description: 'The amount of the estimate.' }),
    __metadata("design:type", Number)
], ItemEstimatesResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '$1,000.00',
        description: 'The formatted amount of the estimate.',
    }),
    __metadata("design:type", String)
], ItemEstimatesResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 5, description: 'The quantity in the estimate.' }),
    __metadata("design:type", Number)
], ItemEstimatesResponseDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '5',
        description: 'The formatted quantity in the estimate.',
    }),
    __metadata("design:type", String)
], ItemEstimatesResponseDto.prototype, "formattedQuantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 200, description: 'The rate in the estimate.' }),
    __metadata("design:type", Number)
], ItemEstimatesResponseDto.prototype, "rate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '$200.00',
        description: 'The formatted rate in the estimate.',
    }),
    __metadata("design:type", String)
], ItemEstimatesResponseDto.prototype, "formattedRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Acme Corp',
        description: 'The display name of the customer.',
    }),
    __metadata("design:type", String)
], ItemEstimatesResponseDto.prototype, "customerDisplayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'USD',
        description: 'The currency code of the customer.',
    }),
    __metadata("design:type", String)
], ItemEstimatesResponseDto.prototype, "customerCurrencyCode", void 0);
exports.ItemEstimatesResponseDto = ItemEstimatesResponseDto = __decorate([
    (0, swagger_2.ApiExtraModels)()
], ItemEstimatesResponseDto);
//# sourceMappingURL=ItemEstimatesResponse.dto.js.map