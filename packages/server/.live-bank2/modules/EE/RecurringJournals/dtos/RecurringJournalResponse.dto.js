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
exports.RecurringJournalResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const AccountingBasis_1 = require("../../../../common/types/AccountingBasis");
const ManualJournalResponse_dto_1 = require("../../../ManualJournals/dtos/ManualJournalResponse.dto");
class RecurringJournalResponseDto {
}
exports.RecurringJournalResponseDto = RecurringJournalResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Recurring journal ID', example: 1 }),
    __metadata("design:type", Number)
], RecurringJournalResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Profile name',
        example: 'Monthly depreciation',
    }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "profileName", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Reference' }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "reference", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Profile notes / journal description' }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Journal type', example: 'Journal' }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "journalType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Accounting basis',
        enum: AccountingBasis_1.AccountingBasis,
        nullable: true,
    }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "basis", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Currency code', example: 'USD' }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Exchange rate', example: 1 }),
    __metadata("design:type", Number)
], RecurringJournalResponseDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Branch ID' }),
    __metadata("design:type", Number)
], RecurringJournalResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Profile status',
        enum: ['active', 'paused', 'completed'],
    }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Recurrence frequency',
        enum: ['day', 'week', 'month', 'year'],
    }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "frequency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Repeat interval', example: 1 }),
    __metadata("design:type", Number)
], RecurringJournalResponseDto.prototype, "repeatInterval", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date', example: '2026-11-06' }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'End date', example: '2027-11-06' }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "endDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Maximum occurrences', example: 12 }),
    __metadata("design:type", Number)
], RecurringJournalResponseDto.prototype, "maxOccurrences", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Generated occurrences count', example: 3 }),
    __metadata("design:type", Number)
], RecurringJournalResponseDto.prototype, "occurrencesCount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Next journal date',
        example: '2026-12-06',
    }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "nextJournalDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Last generated journal date',
        example: '2026-11-06',
    }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "lastJournalDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether generated journals are published automatically',
        example: false,
    }),
    __metadata("design:type", Boolean)
], RecurringJournalResponseDto.prototype, "autoPublish", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Last generation error' }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "lastError", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Consecutive failure count' }),
    __metadata("design:type", Number)
], RecurringJournalResponseDto.prototype, "failureCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total debit amount', example: 1000 }),
    __metadata("design:type", Number)
], RecurringJournalResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Recurring journal entries',
        type: [ManualJournalResponse_dto_1.ManualJournalEntryResponseDto],
    }),
    __metadata("design:type", Array)
], RecurringJournalResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted start date' }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "startDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted end date' }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "endDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted next journal date' }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "nextJournalDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted last journal date' }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "lastJournalDateFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted created date' }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "createdAtFormatted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Formatted amount' }),
    __metadata("design:type", String)
], RecurringJournalResponseDto.prototype, "amountFormatted", void 0);
//# sourceMappingURL=RecurringJournalResponse.dto.js.map