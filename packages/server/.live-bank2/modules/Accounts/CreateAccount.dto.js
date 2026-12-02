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
exports.CreateAccountDTO = void 0;
const Validators_1 = require("../../common/decorators/Validators");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateAccountDTO {
}
exports.CreateAccountDTO = CreateAccountDTO;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(3),
    (0, class_validator_1.MaxLength)(255),
    (0, swagger_1.ApiProperty)({
        description: 'Account name',
        example: 'Cash Account',
        minLength: 3,
        maxLength: 255,
    }),
    __metadata("design:type", String)
], CreateAccountDTO.prototype, "name", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(3),
    (0, class_validator_1.MaxLength)(6),
    (0, swagger_1.ApiProperty)({
        description: 'Account code',
        example: 'CA001',
        required: false,
        minLength: 3,
        maxLength: 6,
    }),
    __metadata("design:type", String)
], CreateAccountDTO.prototype, "code", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'Currency code for the account',
        example: 'USD',
        required: false,
    }),
    __metadata("design:type", String)
], CreateAccountDTO.prototype, "currencyCode", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(3),
    (0, class_validator_1.MaxLength)(255),
    (0, swagger_1.ApiProperty)({
        description: 'Type of account',
        example: 'asset',
        minLength: 3,
        maxLength: 255,
    }),
    __metadata("design:type", String)
], CreateAccountDTO.prototype, "accountType", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(65535),
    (0, swagger_1.ApiProperty)({
        description: 'Account description',
        example: 'Main cash account for daily operations',
        required: false,
        maxLength: 65535,
    }),
    __metadata("design:type", String)
], CreateAccountDTO.prototype, "description", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'ID of the parent account',
        example: 1,
        required: false,
    }),
    __metadata("design:type", Number)
], CreateAccountDTO.prototype, "parentAccountId", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiProperty)({
        description: 'Whether the account is active',
        example: true,
        required: false,
        default: true,
    }),
    __metadata("design:type", Boolean)
], CreateAccountDTO.prototype, "active", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'Plaid account ID for syncing',
        example: 'plaid_account_123456',
        required: false,
    }),
    __metadata("design:type", String)
], CreateAccountDTO.prototype, "plaidAccountId", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'Plaid item ID for syncing',
        example: 'plaid_item_123456',
        required: false,
    }),
    __metadata("design:type", String)
], CreateAccountDTO.prototype, "plaidItemId", void 0);
//# sourceMappingURL=CreateAccount.dto.js.map