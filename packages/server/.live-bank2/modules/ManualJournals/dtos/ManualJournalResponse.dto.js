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
exports.ManualJournalResponseDto = exports.ManualJournalEntryResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
const TrackingCategoryResponse_dto_1 = require("../../TrackingCategories/dtos/TrackingCategoryResponse.dto");
class ManualJournalEntryResponseDto {
}
exports.ManualJournalEntryResponseDto = ManualJournalEntryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Entry index', example: 1 }),
    __metadata("design:type", Number)
], ManualJournalEntryResponseDto.prototype, "index", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Credit amount', example: 1000.0 }),
    __metadata("design:type", Number)
], ManualJournalEntryResponseDto.prototype, "credit", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Debit amount', example: 0.0 }),
    __metadata("design:type", Number)
], ManualJournalEntryResponseDto.prototype, "debit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Account ID', example: 1 }),
    __metadata("design:type", Number)
], ManualJournalEntryResponseDto.prototype, "accountId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Entry note',
        example: 'Payment for services',
    }),
    __metadata("design:type", String)
], ManualJournalEntryResponseDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Contact ID', example: 1 }),
    __metadata("design:type", Number)
], ManualJournalEntryResponseDto.prototype, "contactId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Branch ID', example: 1 }),
    __metadata("design:type", Number)
], ManualJournalEntryResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Project ID', example: 1 }),
    __metadata("design:type", Number)
], ManualJournalEntryResponseDto.prototype, "projectId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Account details' }),
    __metadata("design:type", Object)
], ManualJournalEntryResponseDto.prototype, "account", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Contact details' }),
    __metadata("design:type", Object)
], ManualJournalEntryResponseDto.prototype, "contact", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Branch details' }),
    __metadata("design:type", Object)
], ManualJournalEntryResponseDto.prototype, "branch", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Tracking category assignments',
        type: [TrackingCategoryResponse_dto_1.ManualJournalEntryTrackingCategoryResponseDto],
    }),
    __metadata("design:type", Array)
], ManualJournalEntryResponseDto.prototype, "trackingCategories", void 0);
class ManualJournalResponseDto {
}
exports.ManualJournalResponseDto = ManualJournalResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Manual Journal ID', example: 1 }),
    __metadata("design:type", Number)
], ManualJournalResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Journal date', example: '2024-03-20' }),
    __metadata("design:type", Date)
], ManualJournalResponseDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Journal number', example: 'MJ-2024-001' }),
    __metadata("design:type", String)
], ManualJournalResponseDto.prototype, "journalNumber", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Journal type', example: 'General' }),
    __metadata("design:type", String)
], ManualJournalResponseDto.prototype, "journalType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Accounting basis of the journal entries; null means general, which appears in both cash and accrual reports',
        enum: AccountingBasis_1.AccountingBasis,
        nullable: true,
        example: AccountingBasis_1.AccountingBasis.Accrual,
    }),
    __metadata("design:type", String)
], ManualJournalResponseDto.prototype, "basis", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Reference number', example: 'REF-001' }),
    __metadata("design:type", String)
], ManualJournalResponseDto.prototype, "reference", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total amount', example: 1000.0 }),
    __metadata("design:type", Number)
], ManualJournalResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Currency code', example: 'USD' }),
    __metadata("design:type", String)
], ManualJournalResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Exchange rate', example: 1.0 }),
    __metadata("design:type", Number)
], ManualJournalResponseDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Description',
        example: 'Monthly journal entry',
    }),
    __metadata("design:type", String)
], ManualJournalResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Published status', example: false }),
    __metadata("design:type", Boolean)
], ManualJournalResponseDto.prototype, "isPublished", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Published date',
        example: '2024-03-20',
    }),
    __metadata("design:type", Date)
], ManualJournalResponseDto.prototype, "publishedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Created date', example: '2024-03-20T09:00:00Z' }),
    __metadata("design:type", Date)
], ManualJournalResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Updated date',
        example: '2024-03-20T09:30:00Z',
    }),
    __metadata("design:type", Date)
], ManualJournalResponseDto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Branch ID', example: 1 }),
    __metadata("design:type", Number)
], ManualJournalResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Recurring journal profile ID',
        example: 1,
    }),
    __metadata("design:type", Number)
], ManualJournalResponseDto.prototype, "recurringJournalId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Recurring journal occurrence date',
        example: '2026-11-06',
    }),
    __metadata("design:type", Object)
], ManualJournalResponseDto.prototype, "recurringJournalDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted amount', example: '$1,000.00' }),
    __metadata("design:type", String)
], ManualJournalResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Formatted date', example: 'Mar 20, 2024' }),
    __metadata("design:type", String)
], ManualJournalResponseDto.prototype, "formattedDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Formatted published date',
        example: 'Mar 20, 2024',
    }),
    __metadata("design:type", String)
], ManualJournalResponseDto.prototype, "formattedPublishedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Formatted created date',
        example: 'Mar 20, 2024',
    }),
    __metadata("design:type", String)
], ManualJournalResponseDto.prototype, "formattedCreatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Journal entries',
        type: [ManualJournalEntryResponseDto],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => ManualJournalEntryResponseDto),
    __metadata("design:type", Array)
], ManualJournalResponseDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Attachments' }),
    __metadata("design:type", Array)
], ManualJournalResponseDto.prototype, "attachments", void 0);
//# sourceMappingURL=ManualJournalResponse.dto.js.map