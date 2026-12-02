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
exports.EditCreditNoteDto = exports.CreateCreditNoteDto = exports.CommandCreditNoteDto = exports.CreditNoteEntryDto = void 0;
const Validators_1 = require("../../../common/decorators/Validators");
const ItemEntry_dto_1 = require("../../TransactionItemEntry/dto/ItemEntry.dto");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
var DiscountType;
(function (DiscountType) {
    DiscountType["Percentage"] = "percentage";
    DiscountType["Amount"] = "amount";
})(DiscountType || (DiscountType = {}));
class CreditNoteEntryDto extends ItemEntry_dto_1.ItemEntryDto {
}
exports.CreditNoteEntryDto = CreditNoteEntryDto;
class AttachmentDto {
}
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], AttachmentDto.prototype, "key", void 0);
class CommandCreditNoteDto {
    constructor() {
        this.open = false;
    }
}
exports.CommandCreditNoteDto = CommandCreditNoteDto;
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ example: 1, description: 'The customer ID' }),
    __metadata("design:type", Number)
], CommandCreditNoteDto.prototype, "customerId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsPositive)(),
    (0, swagger_1.ApiProperty)({ example: 3.43, description: 'The exchange rate' }),
    __metadata("design:type", Number)
], CommandCreditNoteDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsDateString)(),
    (0, swagger_1.ApiProperty)({ example: '2021-09-01', description: 'The credit note date' }),
    __metadata("design:type", Date)
], CommandCreditNoteDto.prototype, "creditNoteDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({ example: '123', description: 'The reference number' }),
    __metadata("design:type", String)
], CommandCreditNoteDto.prototype, "referenceNo", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({ example: '123', description: 'The credit note number' }),
    __metadata("design:type", String)
], CommandCreditNoteDto.prototype, "creditNoteNumber", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({ example: '123', description: 'The note' }),
    __metadata("design:type", String)
], CommandCreditNoteDto.prototype, "note", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({ example: '123', description: 'The terms and conditions' }),
    __metadata("design:type", String)
], CommandCreditNoteDto.prototype, "termsConditions", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiProperty)({ example: false, description: 'The credit note is open' }),
    __metadata("design:type", Boolean)
], CommandCreditNoteDto.prototype, "open", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({ example: 1, description: 'The warehouse ID' }),
    __metadata("design:type", Number)
], CommandCreditNoteDto.prototype, "warehouseId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({ example: 1, description: 'The branch ID' }),
    __metadata("design:type", Number)
], CommandCreditNoteDto.prototype, "branchId", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => CreditNoteEntryDto),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, swagger_1.ApiProperty)({
        example: [{ itemId: 1, quantity: 1, rate: 10, taxRateId: 1 }],
        description: 'The credit note entries',
    }),
    __metadata("design:type", Array)
], CommandCreditNoteDto.prototype, "entries", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AttachmentDto),
    __metadata("design:type", Array)
], CommandCreditNoteDto.prototype, "attachments", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({ example: 1, description: 'The pdf template ID' }),
    __metadata("design:type", Number)
], CommandCreditNoteDto.prototype, "pdfTemplateId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({ example: 10, description: 'The discount amount' }),
    __metadata("design:type", Number)
], CommandCreditNoteDto.prototype, "discount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(DiscountType),
    (0, swagger_1.ApiProperty)({
        example: 'percentage',
        description: 'The discount type',
        enum: DiscountType,
    }),
    __metadata("design:type", String)
], CommandCreditNoteDto.prototype, "discountType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CommandCreditNoteDto.prototype, "adjustment", void 0);
class CreateCreditNoteDto extends CommandCreditNoteDto {
}
exports.CreateCreditNoteDto = CreateCreditNoteDto;
class EditCreditNoteDto extends CommandCreditNoteDto {
}
exports.EditCreditNoteDto = EditCreditNoteDto;
//# sourceMappingURL=CreditNote.dto.js.map