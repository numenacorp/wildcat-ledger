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
exports.EditRecurringJournalDto = exports.CreateRecurringJournalDto = exports.CommandRecurringJournalDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const Validators_1 = require("../../../../common/decorators/Validators");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
const ManualJournal_dto_1 = require("../../../ManualJournals/dtos/ManualJournal.dto");
const RecurringJournal_types_1 = require("../RecurringJournal.types");
class CommandRecurringJournalDto {
    constructor() {
        this.journalType = 'Journal';
        this.repeatInterval = 1;
        this.autoPublish = false;
    }
}
exports.CommandRecurringJournalDto = CommandRecurringJournalDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    (0, swagger_1.ApiProperty)({
        description: 'Recurring journal profile name',
        example: 'Monthly depreciation',
    }),
    __metadata("design:type", String)
], CommandRecurringJournalDto.prototype, "profileName", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Reference' }),
    __metadata("design:type", String)
], CommandRecurringJournalDto.prototype, "reference", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Profile notes / journal description' }),
    __metadata("design:type", String)
], CommandRecurringJournalDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Journal type copied to generated journals',
        default: 'Journal',
    }),
    __metadata("design:type", String)
], CommandRecurringJournalDto.prototype, "journalType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(AccountingBasis_1.AccountingBasis),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Accounting basis copied to generated journals',
        enum: AccountingBasis_1.AccountingBasis,
        nullable: true,
    }),
    __metadata("design:type", String)
], CommandRecurringJournalDto.prototype, "basis", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(3),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Currency code', example: 'USD' }),
    __metadata("design:type", String)
], CommandRecurringJournalDto.prototype, "currencyCode", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Exchange rate', example: 1 }),
    __metadata("design:type", Number)
], CommandRecurringJournalDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Branch ID' }),
    __metadata("design:type", Number)
], CommandRecurringJournalDto.prototype, "branchId", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'First journal date',
        example: '2026-11-06',
    }),
    __metadata("design:type", String)
], CommandRecurringJournalDto.prototype, "startDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional end date',
        example: '2027-11-06',
    }),
    __metadata("design:type", String)
], CommandRecurringJournalDto.prototype, "endDate", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(RecurringJournal_types_1.RecurringJournalFrequency),
    (0, swagger_1.ApiProperty)({
        description: 'Recurrence frequency',
        enum: RecurringJournal_types_1.RecurringJournalFrequency,
        example: RecurringJournal_types_1.RecurringJournalFrequency.Month,
    }),
    __metadata("design:type", String)
], CommandRecurringJournalDto.prototype, "frequency", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Repeat every N periods',
        example: 1,
        default: 1,
    }),
    __metadata("design:type", Number)
], CommandRecurringJournalDto.prototype, "repeatInterval", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional maximum number of generated journals',
        example: 12,
    }),
    __metadata("design:type", Number)
], CommandRecurringJournalDto.prototype, "maxOccurrences", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether generated journals are published automatically; otherwise they are saved as drafts',
        default: false,
    }),
    __metadata("design:type", Boolean)
], CommandRecurringJournalDto.prototype, "autoPublish", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => ManualJournal_dto_1.ManualJournalEntryDto),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, swagger_1.ApiProperty)({
        description: 'Recurring journal entries',
        type: ManualJournal_dto_1.ManualJournalEntryDto,
        isArray: true,
    }),
    __metadata("design:type", Array)
], CommandRecurringJournalDto.prototype, "entries", void 0);
class CreateRecurringJournalDto extends CommandRecurringJournalDto {
}
exports.CreateRecurringJournalDto = CreateRecurringJournalDto;
class EditRecurringJournalDto extends CommandRecurringJournalDto {
}
exports.EditRecurringJournalDto = EditRecurringJournalDto;
//# sourceMappingURL=RecurringJournal.dto.js.map