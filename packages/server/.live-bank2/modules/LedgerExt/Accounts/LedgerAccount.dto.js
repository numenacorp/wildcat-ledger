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
exports.LedgerAccountResponseDto = exports.ListLedgerAccountsQueryDto = exports.EditLedgerAccountDto = exports.CreateLedgerChildAccountDto = exports.CreateLedgerAccountDto = exports.ACCOUNT_CODE_MAX_LENGTH = exports.BALANCE_MAX_TRACKING_OPTIONS = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
const StrictDto_1 = require("../../../common/decorators/StrictDto");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
exports.BALANCE_MAX_TRACKING_OPTIONS = 1000;
exports.ACCOUNT_CODE_MAX_LENGTH = 60;
let CreateLedgerAccountDto = class CreateLedgerAccountDto {
};
exports.CreateLedgerAccountDto = CreateLedgerAccountDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The name shown for the account' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateLedgerAccountDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The account number', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(exports.ACCOUNT_CODE_MAX_LENGTH),
    __metadata("design:type", String)
], CreateLedgerAccountDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The account type key', example: 'expense' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateLedgerAccountDto.prototype, "accountType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The id of the parent account', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateLedgerAccountDto.prototype, "parentId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], CreateLedgerAccountDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Free-form data kept with the account',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateLedgerAccountDto.prototype, "metadata", void 0);
exports.CreateLedgerAccountDto = CreateLedgerAccountDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], CreateLedgerAccountDto);
let CreateLedgerChildAccountDto = class CreateLedgerChildAccountDto {
};
exports.CreateLedgerChildAccountDto = CreateLedgerChildAccountDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The name shown for the account' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateLedgerChildAccountDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The account number', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(exports.ACCOUNT_CODE_MAX_LENGTH),
    __metadata("design:type", String)
], CreateLedgerChildAccountDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Keys laid over the parent account's metadata",
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateLedgerChildAccountDto.prototype, "metadata", void 0);
exports.CreateLedgerChildAccountDto = CreateLedgerChildAccountDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], CreateLedgerChildAccountDto);
let EditLedgerAccountDto = class EditLedgerAccountDto {
};
exports.EditLedgerAccountDto = EditLedgerAccountDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'The version of the account the change was made from',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], EditLedgerAccountDto.prototype, "version", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], EditLedgerAccountDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The account number; null clears it',
        required: false,
    }),
    (0, class_validator_1.ValidateIf)((dto) => dto.code !== null && dto.code !== undefined),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(exports.ACCOUNT_CODE_MAX_LENGTH),
    __metadata("design:type", String)
], EditLedgerAccountDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The id of the new parent; null moves the account to the top level',
        required: false,
    }),
    (0, class_validator_1.ValidateIf)((dto) => dto.parentId !== null && dto.parentId !== undefined),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], EditLedgerAccountDto.prototype, "parentId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Replaces the metadata; null removes it',
        required: false,
    }),
    (0, class_validator_1.ValidateIf)((dto) => dto.metadata !== null && dto.metadata !== undefined),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], EditLedgerAccountDto.prototype, "metadata", void 0);
exports.EditLedgerAccountDto = EditLedgerAccountDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], EditLedgerAccountDto);
let ListLedgerAccountsQueryDto = class ListLedgerAccountsQueryDto {
};
exports.ListLedgerAccountsQueryDto = ListLedgerAccountsQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'First day of the balance range, a plain date',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ListLedgerAccountsQueryDto.prototype, "from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Last day of the balance range, a plain date',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ListLedgerAccountsQueryDto.prototype, "to", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['accrual', 'cash'], required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['accrual', 'cash']),
    __metadata("design:type", String)
], ListLedgerAccountsQueryDto.prototype, "basis", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Count entries dated before the workspace's books start, which are left out otherwise",
        enum: ['true', 'false'],
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['true', 'false']),
    __metadata("design:type", String)
], ListLedgerAccountsQueryDto.prototype, "includeBeforeStart", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Count only the entries carrying an option of this tracking category',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], ListLedgerAccountsQueryDto.prototype, "trackingCategory", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'With trackingCategory: count only the entries carrying one of these options of it. May be repeated.',
        required: false,
        type: [String],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => (Array.isArray(value) ? value : [value])),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMaxSize)(exports.BALANCE_MAX_TRACKING_OPTIONS),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.MaxLength)(255, { each: true }),
    __metadata("design:type", Array)
], ListLedgerAccountsQueryDto.prototype, "trackingOption", void 0);
exports.ListLedgerAccountsQueryDto = ListLedgerAccountsQueryDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], ListLedgerAccountsQueryDto);
class LedgerAccountResponseDto {
}
exports.LedgerAccountResponseDto = LedgerAccountResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], LedgerAccountResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    __metadata("design:type", String)
], LedgerAccountResponseDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], LedgerAccountResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], LedgerAccountResponseDto.prototype, "accountType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    __metadata("design:type", Number)
], LedgerAccountResponseDto.prototype, "parentId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'A heading of one of the five root types: it groups accounts and takes no postings',
    }),
    __metadata("design:type", Boolean)
], LedgerAccountResponseDto.prototype, "isTypeRoot", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Raised by every change to the account' }),
    __metadata("design:type", Number)
], LedgerAccountResponseDto.prototype, "version", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'False once archived: the account takes no new line and still reports',
    }),
    __metadata("design:type", Boolean)
], LedgerAccountResponseDto.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    __metadata("design:type", String)
], LedgerAccountResponseDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    __metadata("design:type", Object)
], LedgerAccountResponseDto.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the account can be deleted' }),
    __metadata("design:type", Boolean)
], LedgerAccountResponseDto.prototype, "deletable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Debits less credits, with every descendant' }),
    __metadata("design:type", String)
], LedgerAccountResponseDto.prototype, "balance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Debits less credits of the account alone' }),
    __metadata("design:type", String)
], LedgerAccountResponseDto.prototype, "ownBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Debits less credits of everything before `from`, with every descendant. Present when `from` is sent.',
        required: false,
    }),
    __metadata("design:type", String)
], LedgerAccountResponseDto.prototype, "openingBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Debits less credits of everything before `from`, of the account alone. Present when `from` is sent.',
        required: false,
    }),
    __metadata("design:type", String)
], LedgerAccountResponseDto.prototype, "ownOpeningBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'On an income or expense account, when `to` is sent: debits less credits, with descendants, of everything before the fiscal year `to` falls in',
        required: false,
    }),
    __metadata("design:type", String)
], LedgerAccountResponseDto.prototype, "priorYearsBalance", void 0);
//# sourceMappingURL=LedgerAccount.dto.js.map