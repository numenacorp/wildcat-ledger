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
exports.ListLedgerManualJournalsQueryDto = exports.BulkLedgerManualJournalsDto = exports.LedgerManualJournalDto = exports.LedgerManualJournalEntryDto = exports.LedgerTrackingDto = exports.BULK_MAX_JOURNALS = exports.JOURNAL_MAX_ENTRIES = exports.AMOUNT_PATTERN = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const StrictDto_1 = require("../../../common/decorators/StrictDto");
const LedgerExt_constants_1 = require("../LedgerExt.constants");
exports.AMOUNT_PATTERN = /^\d{1,10}(\.\d{1,3})?$/;
exports.JOURNAL_MAX_ENTRIES = 1000;
exports.BULK_MAX_JOURNALS = 5000;
let LedgerTrackingDto = class LedgerTrackingDto {
};
exports.LedgerTrackingDto = LedgerTrackingDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The name of the tracking category' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], LedgerTrackingDto.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The name of the option of that category' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], LedgerTrackingDto.prototype, "option", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Not used: an option is named through its own route, and none is made by a write',
        required: false,
    }),
    (0, class_validator_1.ValidateIf)((dto) => dto.optionName !== null && dto.optionName !== undefined),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], LedgerTrackingDto.prototype, "optionName", void 0);
exports.LedgerTrackingDto = LedgerTrackingDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerTrackingDto);
let LedgerManualJournalEntryDto = class LedgerManualJournalEntryDto {
};
exports.LedgerManualJournalEntryDto = LedgerManualJournalEntryDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerManualJournalEntryDto.prototype, "accountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'A decimal string; zero when the line is a credit',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(exports.AMOUNT_PATTERN),
    __metadata("design:type", String)
], LedgerManualJournalEntryDto.prototype, "debit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'A decimal string; zero when the line is a debit',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(exports.AMOUNT_PATTERN),
    __metadata("design:type", String)
], LedgerManualJournalEntryDto.prototype, "credit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], LedgerManualJournalEntryDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], LedgerManualJournalEntryDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The customer the line is about. Required on a line to the receivable account.',
        required: false,
    }),
    (0, class_validator_1.ValidateIf)((dto) => dto.customerId !== null && dto.customerId !== undefined),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerManualJournalEntryDto.prototype, "customerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The vendor the line is about. Required on a line to the payable account.',
        required: false,
    }),
    (0, class_validator_1.ValidateIf)((dto) => dto.vendorId !== null && dto.vendorId !== undefined),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], LedgerManualJournalEntryDto.prototype, "vendorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "The customer, by the caller's own id of it, in place of customerId. The customer must exist.",
        required: false,
    }),
    (0, class_validator_1.ValidateIf)((dto) => dto.customerExternalId !== null && dto.customerExternalId !== undefined),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], LedgerManualJournalEntryDto.prototype, "customerExternalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "The vendor, by the caller's own id of it, in place of vendorId. A vendor not seen before is made, with no name, as a bill makes one.",
        required: false,
    }),
    (0, class_validator_1.ValidateIf)((dto) => dto.vendorExternalId !== null && dto.vendorExternalId !== undefined),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], LedgerManualJournalEntryDto.prototype, "vendorExternalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [LedgerTrackingDto], required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => LedgerTrackingDto),
    __metadata("design:type", Array)
], LedgerManualJournalEntryDto.prototype, "tracking", void 0);
exports.LedgerManualJournalEntryDto = LedgerManualJournalEntryDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerManualJournalEntryDto);
let LedgerManualJournalDto = class LedgerManualJournalDto {
};
exports.LedgerManualJournalDto = LedgerManualJournalDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'On an edit: the version of the journal the edit was made from',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], LedgerManualJournalDto.prototype, "version", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.ValidateIf)((dto) => dto.externalId !== null && dto.externalId !== undefined),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(LedgerExt_constants_1.EXTERNAL_ID_MAX_LENGTH),
    __metadata("design:type", String)
], LedgerManualJournalDto.prototype, "externalId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The instant of the journal, as an ISO-8601 timestamp',
    }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], LedgerManualJournalDto.prototype, "postedOn", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(65535),
    __metadata("design:type", String)
], LedgerManualJournalDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], LedgerManualJournalDto.prototype, "reference", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Who created the journal', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], LedgerManualJournalDto.prototype, "createdBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Free-form data kept with the journal',
        required: false,
    }),
    (0, class_validator_1.ValidateIf)((dto) => dto.metadata !== null && dto.metadata !== undefined),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], LedgerManualJournalDto.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [LedgerManualJournalEntryDto] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(2),
    (0, class_validator_1.ArrayMaxSize)(exports.JOURNAL_MAX_ENTRIES),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => LedgerManualJournalEntryDto),
    __metadata("design:type", Array)
], LedgerManualJournalDto.prototype, "entries", void 0);
exports.LedgerManualJournalDto = LedgerManualJournalDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], LedgerManualJournalDto);
let BulkLedgerManualJournalsDto = class BulkLedgerManualJournalsDto {
};
exports.BulkLedgerManualJournalsDto = BulkLedgerManualJournalsDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [LedgerManualJournalDto] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ArrayMaxSize)(exports.BULK_MAX_JOURNALS),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => LedgerManualJournalDto),
    __metadata("design:type", Array)
], BulkLedgerManualJournalsDto.prototype, "journals", void 0);
exports.BulkLedgerManualJournalsDto = BulkLedgerManualJournalsDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], BulkLedgerManualJournalsDto);
let ListLedgerManualJournalsQueryDto = class ListLedgerManualJournalsQueryDto {
};
exports.ListLedgerManualJournalsQueryDto = ListLedgerManualJournalsQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Earliest instant, inclusive', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ListLedgerManualJournalsQueryDto.prototype, "from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Latest instant, inclusive', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ListLedgerManualJournalsQueryDto.prototype, "to", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Comma-separated external ids', required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ListLedgerManualJournalsQueryDto.prototype, "externalIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d+$/),
    __metadata("design:type", String)
], ListLedgerManualJournalsQueryDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Matches)(/^\d+$/),
    __metadata("design:type", String)
], ListLedgerManualJournalsQueryDto.prototype, "pageSize", void 0);
exports.ListLedgerManualJournalsQueryDto = ListLedgerManualJournalsQueryDto = __decorate([
    (0, StrictDto_1.StrictDto)()
], ListLedgerManualJournalsQueryDto);
//# sourceMappingURL=LedgerManualJournal.dto.js.map