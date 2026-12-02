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
exports.EditRecurringInvoiceDto = exports.CreateRecurringInvoiceDto = exports.CommandRecurringInvoiceDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const Validators_1 = require("../../../common/decorators/Validators");
const Discount_1 = require("../../../common/types/Discount");
const ItemEntry_dto_1 = require("../../TransactionItemEntry/dto/ItemEntry.dto");
const RecurringInvoice_types_1 = require("../RecurringInvoice.types");
class CommandRecurringInvoiceDto {
    constructor() {
        this.repeatInterval = 1;
        this.dueDays = 0;
        this.deliveryMode = RecurringInvoice_types_1.RecurringInvoiceDeliveryMode.Draft;
        this.attachInvoice = true;
    }
}
exports.CommandRecurringInvoiceDto = CommandRecurringInvoiceDto;
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ description: 'Customer ID', example: 1 }),
    __metadata("design:type", Number)
], CommandRecurringInvoiceDto.prototype, "customerId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'Recurring invoice profile name',
        example: 'Monthly retainer',
    }),
    __metadata("design:type", String)
], CommandRecurringInvoiceDto.prototype, "profileName", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The first invoice date',
        example: '2026-11-05',
    }),
    __metadata("design:type", String)
], CommandRecurringInvoiceDto.prototype, "startDate", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(RecurringInvoice_types_1.RecurringInvoiceFrequency),
    (0, swagger_1.ApiProperty)({
        description: 'Recurrence frequency',
        enum: RecurringInvoice_types_1.RecurringInvoiceFrequency,
        example: RecurringInvoice_types_1.RecurringInvoiceFrequency.Month,
    }),
    __metadata("design:type", String)
], CommandRecurringInvoiceDto.prototype, "frequency", void 0);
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
], CommandRecurringInvoiceDto.prototype, "repeatInterval", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional end date',
        example: '2027-11-05',
    }),
    __metadata("design:type", String)
], CommandRecurringInvoiceDto.prototype, "endDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional maximum number of generated invoices',
        example: 12,
    }),
    __metadata("design:type", Number)
], CommandRecurringInvoiceDto.prototype, "maxOccurrences", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Due date offset in days from the invoice date',
        example: 15,
        default: 0,
    }),
    __metadata("design:type", Number)
], CommandRecurringInvoiceDto.prototype, "dueDays", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(RecurringInvoice_types_1.RecurringInvoiceDeliveryMode),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'What to do with generated invoices',
        enum: RecurringInvoice_types_1.RecurringInvoiceDeliveryMode,
        default: RecurringInvoice_types_1.RecurringInvoiceDeliveryMode.Draft,
    }),
    __metadata("design:type", String)
], CommandRecurringInvoiceDto.prototype, "deliveryMode", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Email subject override' }),
    __metadata("design:type", String)
], CommandRecurringInvoiceDto.prototype, "emailSubject", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Email message override' }),
    __metadata("design:type", String)
], CommandRecurringInvoiceDto.prototype, "emailMessage", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Email CC recipients', type: [String] }),
    __metadata("design:type", Array)
], CommandRecurringInvoiceDto.prototype, "emailCc", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Email BCC recipients', type: [String] }),
    __metadata("design:type", Array)
], CommandRecurringInvoiceDto.prototype, "emailBcc", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether the generated invoice PDF is attached',
        default: true,
    }),
    __metadata("design:type", Boolean)
], CommandRecurringInvoiceDto.prototype, "attachInvoice", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Reference number' }),
    __metadata("design:type", String)
], CommandRecurringInvoiceDto.prototype, "referenceNo", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Invoice message' }),
    __metadata("design:type", String)
], CommandRecurringInvoiceDto.prototype, "invoiceMessage", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Terms and conditions' }),
    __metadata("design:type", String)
], CommandRecurringInvoiceDto.prototype, "termsConditions", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Exchange rate', example: 1 }),
    __metadata("design:type", Number)
], CommandRecurringInvoiceDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Branch ID' }),
    __metadata("design:type", Number)
], CommandRecurringInvoiceDto.prototype, "branchId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Warehouse ID' }),
    __metadata("design:type", Number)
], CommandRecurringInvoiceDto.prototype, "warehouseId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'PDF template ID' }),
    __metadata("design:type", Number)
], CommandRecurringInvoiceDto.prototype, "pdfTemplateId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether tax is inclusive' }),
    __metadata("design:type", Boolean)
], CommandRecurringInvoiceDto.prototype, "isInclusiveTax", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Discount value' }),
    __metadata("design:type", Number)
], CommandRecurringInvoiceDto.prototype, "discount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(Discount_1.DiscountType),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Discount type', enum: Discount_1.DiscountType }),
    __metadata("design:type", String)
], CommandRecurringInvoiceDto.prototype, "discountType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'Adjustment amount' }),
    __metadata("design:type", Number)
], CommandRecurringInvoiceDto.prototype, "adjustment", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => ItemEntry_dto_1.ItemEntryDto),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, swagger_1.ApiProperty)({
        description: 'Recurring invoice line items',
        type: ItemEntry_dto_1.ItemEntryDto,
        isArray: true,
    }),
    __metadata("design:type", Array)
], CommandRecurringInvoiceDto.prototype, "entries", void 0);
class CreateRecurringInvoiceDto extends CommandRecurringInvoiceDto {
}
exports.CreateRecurringInvoiceDto = CreateRecurringInvoiceDto;
class EditRecurringInvoiceDto extends CommandRecurringInvoiceDto {
}
exports.EditRecurringInvoiceDto = EditRecurringInvoiceDto;
//# sourceMappingURL=RecurringInvoice.dto.js.map