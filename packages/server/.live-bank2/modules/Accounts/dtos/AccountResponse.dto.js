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
exports.AccountResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class AccountResponseDto {
}
exports.AccountResponseDto = AccountResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the account',
        example: 1,
    }),
    __metadata("design:type", Number)
], AccountResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The name of the account',
        example: 'Cash Account',
    }),
    __metadata("design:type", String)
], AccountResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The slug of the account',
        example: 'cash-account',
    }),
    __metadata("design:type", String)
], AccountResponseDto.prototype, "slug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The code of the account',
        example: '1001',
    }),
    __metadata("design:type", String)
], AccountResponseDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The index of the account',
        example: 1,
    }),
    __metadata("design:type", Number)
], AccountResponseDto.prototype, "index", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The type of the account',
        example: 'bank',
    }),
    __metadata("design:type", String)
], AccountResponseDto.prototype, "accountType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted account type label',
        example: 'Bank Account',
    }),
    __metadata("design:type", String)
], AccountResponseDto.prototype, "accountTypeLabel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The parent account ID',
        example: null,
    }),
    __metadata("design:type", Number)
], AccountResponseDto.prototype, "parentAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the account is predefined',
        example: false,
    }),
    __metadata("design:type", Boolean)
], AccountResponseDto.prototype, "predefined", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The currency code of the account',
        example: 'USD',
    }),
    __metadata("design:type", String)
], AccountResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the account is active',
        example: true,
    }),
    __metadata("design:type", Boolean)
], AccountResponseDto.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The bank balance of the account',
        example: 5000.0,
    }),
    __metadata("design:type", Number)
], AccountResponseDto.prototype, "bankBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted bank balance',
        example: '$5,000.00',
    }),
    __metadata("design:type", String)
], AccountResponseDto.prototype, "bankBalanceFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The last feeds update timestamp',
        example: '2024-03-20T10:30:00Z',
    }),
    __metadata("design:type", Object)
], AccountResponseDto.prototype, "lastFeedsUpdatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted last feeds update timestamp',
        example: 'Mar 20, 2024 10:30 AM',
    }),
    __metadata("design:type", String)
], AccountResponseDto.prototype, "lastFeedsUpdatedAtFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The amount of the account',
        example: 5000.0,
    }),
    __metadata("design:type", Number)
], AccountResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted amount',
        example: '$5,000.00',
    }),
    __metadata("design:type", String)
], AccountResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The Plaid item ID',
        example: 'plaid-item-123',
    }),
    __metadata("design:type", String)
], AccountResponseDto.prototype, "plaidItemId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The Plaid account ID',
        example: 'plaid-account-456',
    }),
    __metadata("design:type", String)
], AccountResponseDto.prototype, "plaidAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the feeds are active',
        example: true,
    }),
    __metadata("design:type", Boolean)
], AccountResponseDto.prototype, "isFeedsActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the account is syncing owner',
        example: true,
    }),
    __metadata("design:type", Boolean)
], AccountResponseDto.prototype, "isSyncingOwner", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the feeds are paused',
        example: false,
    }),
    __metadata("design:type", Boolean)
], AccountResponseDto.prototype, "isFeedsPaused", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The account normal',
        example: 'debit',
    }),
    __metadata("design:type", String)
], AccountResponseDto.prototype, "accountNormal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted account normal',
        example: 'Debit',
    }),
    __metadata("design:type", String)
], AccountResponseDto.prototype, "accountNormalFormatted", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The flatten name with all dependant accounts names',
        example: 'Assets: Cash Account',
    }),
    __metadata("design:type", String)
], AccountResponseDto.prototype, "flattenName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The account level in the hierarchy',
        example: 2,
    }),
    __metadata("design:type", Number)
], AccountResponseDto.prototype, "accountLevel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The creation timestamp',
        example: '2024-03-20T10:00:00Z',
    }),
    __metadata("design:type", Date)
], AccountResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The update timestamp',
        example: '2024-03-20T10:30:00Z',
    }),
    __metadata("design:type", Date)
], AccountResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=AccountResponse.dto.js.map