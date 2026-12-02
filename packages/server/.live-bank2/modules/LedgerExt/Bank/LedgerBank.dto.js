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
exports.BankLineMemoDto = exports.BulkUncategorizeBankLinesDto = exports.BulkCategorizeBankLinesDto = exports.BulkCategorizeItemDto = exports.CategorizeBankLineDto = exports.BankLinePartDto = exports.BankLineAccountMetadataDto = exports.ExchangeBankLinkDto = exports.CreateBankLinkTokenDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
const StrictDto_1 = require("../../../common/decorators/StrictDto");
const LedgerBill_dto_1 = require("../Trade/LedgerBill.dto");
const bank_constants_1 = require("./bank.constants");
const present = (key) => (dto) => dto[key] !== null && dto[key] !== undefined;
const optional = (...decorators) => (target, key) => {
    (0, swagger_1.ApiProperty)({ required: false, nullable: true })(target, key);
    (0, class_validator_1.ValidateIf)(present(key))(target, key);
    decorators.forEach((decorator) => decorator(target, key));
};
let CreateBankLinkTokenDto = class CreateBankLinkTokenDto {
};
exports.CreateBankLinkTokenDto = CreateBankLinkTokenDto;
__decorate([
    optional((0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)(), (0, class_validator_1.MaxLength)(255)),
    __metadata("design:type", String)
], CreateBankLinkTokenDto.prototype, "itemId", void 0);
exports.CreateBankLinkTokenDto = CreateBankLinkTokenDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], CreateBankLinkTokenDto);
let ExchangeBankLinkDto = class ExchangeBankLinkDto {
};
exports.ExchangeBankLinkDto = ExchangeBankLinkDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The public token Plaid Link answered with' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], ExchangeBankLinkDto.prototype, "publicToken", void 0);
__decorate([
    optional((0, class_validator_1.IsString)(), (0, class_validator_1.MaxLength)(255)),
    __metadata("design:type", String)
], ExchangeBankLinkDto.prototype, "institutionId", void 0);
__decorate([
    optional((0, class_validator_1.IsString)(), (0, class_validator_1.MaxLength)(255)),
    __metadata("design:type", String)
], ExchangeBankLinkDto.prototype, "institutionName", void 0);
exports.ExchangeBankLinkDto = ExchangeBankLinkDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], ExchangeBankLinkDto);
let BankLineAccountMetadataDto = class BankLineAccountMetadataDto {
};
exports.BankLineAccountMetadataDto = BankLineAccountMetadataDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], BankLineAccountMetadataDto.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], BankLineAccountMetadataDto.prototype, "value", void 0);
exports.BankLineAccountMetadataDto = BankLineAccountMetadataDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], BankLineAccountMetadataDto);
let BankLinePartDto = class BankLinePartDto {
};
exports.BankLinePartDto = BankLinePartDto;
__decorate([
    optional((0, class_validator_1.IsInt)(), (0, class_validator_1.Min)(1)),
    __metadata("design:type", Number)
], BankLinePartDto.prototype, "accountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        nullable: true,
        type: BankLineAccountMetadataDto,
        description: 'Names the account by a value its metadata carries, in place of its id',
    }),
    (0, class_validator_1.ValidateIf)(present('accountMetadata')),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => BankLineAccountMetadataDto),
    __metadata("design:type", BankLineAccountMetadataDto)
], BankLinePartDto.prototype, "accountMetadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        nullable: true,
        description: 'A decimal string, above zero. Left out on a single part, which takes the whole line',
    }),
    (0, class_validator_1.ValidateIf)(present('amount')),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(LedgerBill_dto_1.MONEY_PATTERN),
    __metadata("design:type", String)
], BankLinePartDto.prototype, "amount", void 0);
exports.BankLinePartDto = BankLinePartDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], BankLinePartDto);
let CategorizeBankLineDto = class CategorizeBankLineDto {
};
exports.CategorizeBankLineDto = CategorizeBankLineDto;
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true, type: [BankLinePartDto] }),
    (0, class_validator_1.ValidateIf)(present('parts')),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ArrayMaxSize)(bank_constants_1.BANK_SPLIT_MAX_PARTS),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => BankLinePartDto),
    __metadata("design:type", Array)
], CategorizeBankLineDto.prototype, "parts", void 0);
__decorate([
    optional((0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)(), (0, class_validator_1.MaxLength)(60)),
    __metadata("design:type", String)
], CategorizeBankLineDto.prototype, "exclusionType", void 0);
exports.CategorizeBankLineDto = CategorizeBankLineDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], CategorizeBankLineDto);
let BulkCategorizeItemDto = class BulkCategorizeItemDto extends CategorizeBankLineDto {
};
exports.BulkCategorizeItemDto = BulkCategorizeItemDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], BulkCategorizeItemDto.prototype, "lineId", void 0);
exports.BulkCategorizeItemDto = BulkCategorizeItemDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], BulkCategorizeItemDto);
let BulkCategorizeBankLinesDto = class BulkCategorizeBankLinesDto {
};
exports.BulkCategorizeBankLinesDto = BulkCategorizeBankLinesDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [BulkCategorizeItemDto] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ArrayMaxSize)(bank_constants_1.BANK_BULK_MAX),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => BulkCategorizeItemDto),
    __metadata("design:type", Array)
], BulkCategorizeBankLinesDto.prototype, "lines", void 0);
exports.BulkCategorizeBankLinesDto = BulkCategorizeBankLinesDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], BulkCategorizeBankLinesDto);
let BulkUncategorizeBankLinesDto = class BulkUncategorizeBankLinesDto {
};
exports.BulkUncategorizeBankLinesDto = BulkUncategorizeBankLinesDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [Number] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ArrayMaxSize)(bank_constants_1.BANK_BULK_MAX),
    (0, class_validator_1.IsInt)({ each: true }),
    __metadata("design:type", Array)
], BulkUncategorizeBankLinesDto.prototype, "lineIds", void 0);
exports.BulkUncategorizeBankLinesDto = BulkUncategorizeBankLinesDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], BulkUncategorizeBankLinesDto);
let BankLineMemoDto = class BankLineMemoDto {
};
exports.BankLineMemoDto = BankLineMemoDto;
__decorate([
    optional((0, class_validator_1.IsString)(), (0, class_validator_1.MaxLength)(65535)),
    __metadata("design:type", String)
], BankLineMemoDto.prototype, "memo", void 0);
exports.BankLineMemoDto = BankLineMemoDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], BankLineMemoDto);
//# sourceMappingURL=LedgerBank.dto.js.map