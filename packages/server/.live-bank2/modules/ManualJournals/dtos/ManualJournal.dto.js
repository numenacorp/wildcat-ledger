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
exports.EditManualJournalDto = exports.CreateManualJournalDto = exports.CommandManualJournalDto = exports.ManualJournalEntryDto = void 0;
const Validators_1 = require("../../../common/decorators/Validators");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const TrackingCategory_dto_1 = require("../../TrackingCategories/dtos/TrackingCategory.dto");
class ManualJournalEntryDto {
}
exports.ManualJournalEntryDto = ManualJournalEntryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Entry index' }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], ManualJournalEntryDto.prototype, "index", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Credit amount' }),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], ManualJournalEntryDto.prototype, "credit", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Debit amount' }),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], ManualJournalEntryDto.prototype, "debit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account ID' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], ManualJournalEntryDto.prototype, "accountId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Entry note' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ManualJournalEntryDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Contact ID' }),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], ManualJournalEntryDto.prototype, "contactId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Branch ID' }),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], ManualJournalEntryDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Project ID' }),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], ManualJournalEntryDto.prototype, "projectId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Tracking category assignments of the entry',
        type: [TrackingCategory_dto_1.TrackingCategoryAssignmentDto],
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => TrackingCategory_dto_1.TrackingCategoryAssignmentDto),
    __metadata("design:type", Array)
], ManualJournalEntryDto.prototype, "trackingCategories", void 0);
class AttachmentDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Attachment key' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AttachmentDto.prototype, "key", void 0);
class CommandManualJournalDto {
}
exports.CommandManualJournalDto = CommandManualJournalDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Journal date' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Date)
], CommandManualJournalDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Currency code' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CommandManualJournalDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Exchange rate' }),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CommandManualJournalDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Journal number' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CommandManualJournalDto.prototype, "journalNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Journal type' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CommandManualJournalDto.prototype, "journalType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Accounting basis of the journal entries; null means general, which appears in both cash and accrual reports',
        enum: AccountingBasis_1.AccountingBasis,
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(AccountingBasis_1.AccountingBasis),
    __metadata("design:type", String)
], CommandManualJournalDto.prototype, "basis", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Reference' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CommandManualJournalDto.prototype, "reference", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Description' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CommandManualJournalDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Branch ID' }),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CommandManualJournalDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Publish status' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CommandManualJournalDto.prototype, "publish", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Journal entries',
        type: [ManualJournalEntryDto],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => ManualJournalEntryDto),
    __metadata("design:type", Array)
], CommandManualJournalDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Attachments', type: [AttachmentDto] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AttachmentDto),
    __metadata("design:type", Array)
], CommandManualJournalDto.prototype, "attachments", void 0);
class CreateManualJournalDto extends CommandManualJournalDto {
}
exports.CreateManualJournalDto = CreateManualJournalDto;
class EditManualJournalDto extends CommandManualJournalDto {
}
exports.EditManualJournalDto = EditManualJournalDto;
//# sourceMappingURL=ManualJournal.dto.js.map