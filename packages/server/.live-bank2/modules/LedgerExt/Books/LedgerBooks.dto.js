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
exports.ImportLedgerOpeningBalancesDto = exports.LedgerOpeningBalanceRowDto = exports.CreateLedgerLoanDto = exports.CreateLedgerValueUpdateDto = exports.EditLedgerFixedAssetDto = exports.CreateLedgerFixedAssetDto = exports.LedgerFundingDto = exports.FUNDING_SOURCES = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
const StrictDto_1 = require("../../../common/decorators/StrictDto");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
const LedgerBill_dto_1 = require("../Trade/LedgerBill.dto");
const books_constants_1 = require("./books.constants");
const present = (key) => (dto) => dto[key] !== null && dto[key] !== undefined;
const optional = (...decorators) => (target, key) => {
    (0, swagger_1.ApiProperty)({ required: false, nullable: true })(target, key);
    (0, class_validator_1.ValidateIf)(present(key))(target, key);
    decorators.forEach((decorator) => decorator(target, key));
};
const money = () => (target, key) => {
    (0, class_validator_1.IsString)()(target, key);
    (0, class_validator_1.Matches)(LedgerBill_dto_1.MONEY_PATTERN)(target, key);
};
exports.FUNDING_SOURCES = ['opening', 'account'];
let LedgerFundingDto = class LedgerFundingDto {
};
exports.LedgerFundingDto = LedgerFundingDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'A decimal string' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(LedgerBill_dto_1.MONEY_PATTERN),
    __metadata("design:type", String)
], LedgerFundingDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The instant the entry is dated at' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], LedgerFundingDto.prototype, "postedOn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: exports.FUNDING_SOURCES,
        description: '`account`: the other side goes to the account named, such as the bank account an asset was bought from or a loan was received into. `opening`: it was held when the books began, and the other side goes to opening balance equity; refused when dated after the day the books start.',
    }),
    (0, class_validator_1.IsIn)(exports.FUNDING_SOURCES),
    __metadata("design:type", String)
], LedgerFundingDto.prototype, "from", void 0);
__decorate([
    optional((0, class_validator_1.IsInt)()),
    __metadata("design:type", Number)
], LedgerFundingDto.prototype, "accountId", void 0);
exports.LedgerFundingDto = LedgerFundingDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerFundingDto);
let CreateLedgerFixedAssetDto = class CreateLedgerFixedAssetDto {
};
exports.CreateLedgerFixedAssetDto = CreateLedgerFixedAssetDto;
__decorate([
    optional((0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)(), (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH)),
    __metadata("design:type", String)
], CreateLedgerFixedAssetDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateLedgerFixedAssetDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Kept as sent' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(60),
    __metadata("design:type", String)
], CreateLedgerFixedAssetDto.prototype, "assetType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'A decimal string' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(LedgerBill_dto_1.MONEY_PATTERN),
    __metadata("design:type", String)
], CreateLedgerFixedAssetDto.prototype, "cost", void 0);
__decorate([
    optional(money()),
    __metadata("design:type", String)
], CreateLedgerFixedAssetDto.prototype, "salvageValue", void 0);
__decorate([
    optional((0, class_validator_1.IsInt)(), (0, class_validator_1.Min)(0)),
    __metadata("design:type", Number)
], CreateLedgerFixedAssetDto.prototype, "usefulLifeMonths", void 0);
__decorate([
    optional((0, class_validator_1.IsInt)()),
    __metadata("design:type", Number)
], CreateLedgerFixedAssetDto.prototype, "accumulatedAccountId", void 0);
__decorate([
    optional((0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)(), (0, class_validator_1.MaxLength)(60)),
    __metadata("design:type", String)
], CreateLedgerFixedAssetDto.prototype, "accumulatedAccountSlug", void 0);
__decorate([
    optional((0, class_validator_1.IsObject)()),
    __metadata("design:type", Object)
], CreateLedgerFixedAssetDto.prototype, "metadata", void 0);
__decorate([
    optional((0, class_validator_1.ValidateNested)(), (0, class_transformer_1.Type)(() => LedgerFundingDto)),
    __metadata("design:type", LedgerFundingDto)
], CreateLedgerFixedAssetDto.prototype, "funding", void 0);
exports.CreateLedgerFixedAssetDto = CreateLedgerFixedAssetDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], CreateLedgerFixedAssetDto);
let EditLedgerFixedAssetDto = class EditLedgerFixedAssetDto {
};
exports.EditLedgerFixedAssetDto = EditLedgerFixedAssetDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'The version of the asset the change was made from',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], EditLedgerFixedAssetDto.prototype, "version", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], EditLedgerFixedAssetDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)(present('salvageValue')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(LedgerBill_dto_1.MONEY_PATTERN),
    __metadata("design:type", String)
], EditLedgerFixedAssetDto.prototype, "salvageValue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)(present('usefulLifeMonths')),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], EditLedgerFixedAssetDto.prototype, "usefulLifeMonths", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)(present('accumulatedAccountId')),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], EditLedgerFixedAssetDto.prototype, "accumulatedAccountId", void 0);
__decorate([
    optional((0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)(), (0, class_validator_1.MaxLength)(60)),
    __metadata("design:type", String)
], EditLedgerFixedAssetDto.prototype, "accumulatedAccountSlug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)(present('metadata')),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], EditLedgerFixedAssetDto.prototype, "metadata", void 0);
exports.EditLedgerFixedAssetDto = EditLedgerFixedAssetDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], EditLedgerFixedAssetDto);
let CreateLedgerValueUpdateDto = class CreateLedgerValueUpdateDto {
};
exports.CreateLedgerValueUpdateDto = CreateLedgerValueUpdateDto;
__decorate([
    optional((0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)(), (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH)),
    __metadata("design:type", String)
], CreateLedgerValueUpdateDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateLedgerValueUpdateDto.prototype, "assetId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'A decimal string' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(LedgerBill_dto_1.MONEY_PATTERN),
    __metadata("design:type", String)
], CreateLedgerValueUpdateDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Kept as sent' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(60),
    __metadata("design:type", String)
], CreateLedgerValueUpdateDto.prototype, "updateType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateLedgerValueUpdateDto.prototype, "postedOn", void 0);
__decorate([
    optional((0, class_validator_1.IsString)(), (0, class_validator_1.MaxLength)(65535)),
    __metadata("design:type", String)
], CreateLedgerValueUpdateDto.prototype, "note", void 0);
__decorate([
    optional((0, class_validator_1.IsInt)()),
    __metadata("design:type", Number)
], CreateLedgerValueUpdateDto.prototype, "counterAccountId", void 0);
__decorate([
    optional((0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)(), (0, class_validator_1.MaxLength)(60)),
    __metadata("design:type", String)
], CreateLedgerValueUpdateDto.prototype, "counterAccountSlug", void 0);
exports.CreateLedgerValueUpdateDto = CreateLedgerValueUpdateDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], CreateLedgerValueUpdateDto);
let CreateLedgerLoanDto = class CreateLedgerLoanDto {
};
exports.CreateLedgerLoanDto = CreateLedgerLoanDto;
__decorate([
    optional((0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)(), (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH)),
    __metadata("design:type", String)
], CreateLedgerLoanDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateLedgerLoanDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Kept as sent' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(60),
    __metadata("design:type", String)
], CreateLedgerLoanDto.prototype, "loanType", void 0);
__decorate([
    optional((0, class_validator_1.IsISO8601)({ strict: true })),
    __metadata("design:type", String)
], CreateLedgerLoanDto.prototype, "originationDate", void 0);
__decorate([
    optional(money()),
    __metadata("design:type", String)
], CreateLedgerLoanDto.prototype, "originalPrincipal", void 0);
__decorate([
    optional(money()),
    __metadata("design:type", String)
], CreateLedgerLoanDto.prototype, "creditLimit", void 0);
__decorate([
    optional((0, class_validator_1.IsInt)(), (0, class_validator_1.Min)(0)),
    __metadata("design:type", Number)
], CreateLedgerLoanDto.prototype, "loanTermMonths", void 0);
__decorate([
    optional((0, class_validator_1.IsObject)()),
    __metadata("design:type", Object)
], CreateLedgerLoanDto.prototype, "metadata", void 0);
__decorate([
    optional((0, class_validator_1.ValidateNested)(), (0, class_transformer_1.Type)(() => LedgerFundingDto)),
    __metadata("design:type", LedgerFundingDto)
], CreateLedgerLoanDto.prototype, "funding", void 0);
exports.CreateLedgerLoanDto = CreateLedgerLoanDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], CreateLedgerLoanDto);
let LedgerOpeningBalanceRowDto = class LedgerOpeningBalanceRowDto {
};
exports.LedgerOpeningBalanceRowDto = LedgerOpeningBalanceRowDto;
__decorate([
    optional((0, class_validator_1.IsString)(), (0, class_validator_1.MaxLength)(255)),
    __metadata("design:type", String)
], LedgerOpeningBalanceRowDto.prototype, "code", void 0);
__decorate([
    optional((0, class_validator_1.IsString)(), (0, class_validator_1.MaxLength)(255)),
    __metadata("design:type", String)
], LedgerOpeningBalanceRowDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'A decimal string' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(LedgerBill_dto_1.MONEY_PATTERN),
    __metadata("design:type", String)
], LedgerOpeningBalanceRowDto.prototype, "debit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'A decimal string' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(LedgerBill_dto_1.MONEY_PATTERN),
    __metadata("design:type", String)
], LedgerOpeningBalanceRowDto.prototype, "credit", void 0);
exports.LedgerOpeningBalanceRowDto = LedgerOpeningBalanceRowDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerOpeningBalanceRowDto);
let ImportLedgerOpeningBalancesDto = class ImportLedgerOpeningBalancesDto {
};
exports.ImportLedgerOpeningBalancesDto = ImportLedgerOpeningBalancesDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The instant every opening entry is dated at' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ImportLedgerOpeningBalancesDto.prototype, "postedOn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [LedgerOpeningBalanceRowDto] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ArrayMaxSize)(books_constants_1.OPENING_MAX_BALANCES),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => LedgerOpeningBalanceRowDto),
    __metadata("design:type", Array)
], ImportLedgerOpeningBalancesDto.prototype, "balances", void 0);
exports.ImportLedgerOpeningBalancesDto = ImportLedgerOpeningBalancesDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], ImportLedgerOpeningBalancesDto);
//# sourceMappingURL=LedgerBooks.dto.js.map