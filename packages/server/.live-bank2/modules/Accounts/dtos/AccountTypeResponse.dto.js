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
exports.AccountTypeResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class AccountTypeResponseDto {
}
exports.AccountTypeResponseDto = AccountTypeResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The display label for the account type',
        example: 'Cash',
    }),
    __metadata("design:type", String)
], AccountTypeResponseDto.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique key for the account type',
        example: 'cash',
    }),
    __metadata("design:type", String)
], AccountTypeResponseDto.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The normal balance type for the account',
        example: 'debit',
    }),
    __metadata("design:type", String)
], AccountTypeResponseDto.prototype, "normal", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The parent type of the account',
        example: 'current-asset',
    }),
    __metadata("design:type", String)
], AccountTypeResponseDto.prototype, "parentType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The root type of the account',
        example: 'asset',
    }),
    __metadata("design:type", String)
], AccountTypeResponseDto.prototype, "rootType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the account type supports multiple currencies',
        example: true,
    }),
    __metadata("design:type", Boolean)
], AccountTypeResponseDto.prototype, "multiCurrency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the account type appears on the balance sheet',
        example: true,
    }),
    __metadata("design:type", Boolean)
], AccountTypeResponseDto.prototype, "balanceSheet", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the account type appears on the income sheet',
        example: false,
    }),
    __metadata("design:type", Boolean)
], AccountTypeResponseDto.prototype, "incomeSheet", void 0);
//# sourceMappingURL=AccountTypeResponse.dto.js.map