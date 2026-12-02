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
exports.EditSaleInvoiceDto = exports.CreateSaleInvoiceDto = exports.PaymentMethodDto = void 0;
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
class PaymentMethodDto {
}
exports.PaymentMethodDto = PaymentMethodDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The ID of the payment integration',
        example: 1,
    }),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], PaymentMethodDto.prototype, "paymentIntegrationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the payment method is enabled',
        example: true,
    }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], PaymentMethodDto.prototype, "enable", void 0);
class AttachmentDto {
}
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AttachmentDto.prototype, "key", void 0);
class CommandSaleInvoiceDto {
    constructor() {
        this.delivered = false;
    }
}
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ description: 'Customer ID', example: 1 }),
    __metadata("design:type", Number)
], CommandSaleInvoiceDto.prototype, "customerId", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ description: 'Invoice date', example: '2023-01-01' }),
    __metadata("design:type", Date)
], CommandSaleInvoiceDto.prototype, "invoiceDate", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ description: 'Due date', example: '2023-01-15' }),
    __metadata("design:type", Date)
], CommandSaleInvoiceDto.prototype, "dueDate", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'Invoice number',
        required: false,
        example: 'INV-001',
    }),
    __metadata("design:type", String)
], CommandSaleInvoiceDto.prototype, "invoiceNo", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'Reference number',
        required: false,
        example: 'REF-001',
    }),
    __metadata("design:type", String)
], CommandSaleInvoiceDto.prototype, "referenceNo", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiProperty)({
        description: 'Whether the invoice is delivered',
        default: false,
        required: false,
    }),
    __metadata("design:type", Boolean)
], CommandSaleInvoiceDto.prototype, "delivered", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'Invoice message',
        required: false,
        example: 'Thank you for your business',
    }),
    __metadata("design:type", String)
], CommandSaleInvoiceDto.prototype, "invoiceMessage", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'Terms and conditions',
        required: false,
        example: 'Payment due within 14 days',
    }),
    __metadata("design:type", String)
], CommandSaleInvoiceDto.prototype, "termsConditions", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, swagger_1.ApiProperty)({
        description: 'Exchange rate',
        required: false,
        minimum: 0,
        example: 1.0,
    }),
    __metadata("design:type", Number)
], CommandSaleInvoiceDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({ description: 'Warehouse ID', required: false, example: 1 }),
    __metadata("design:type", Number)
], CommandSaleInvoiceDto.prototype, "warehouseId", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({ description: 'Branch ID', required: false, example: 1 }),
    __metadata("design:type", Number)
], CommandSaleInvoiceDto.prototype, "branchId", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({ description: 'Project ID', required: false, example: 1 }),
    __metadata("design:type", Number)
], CommandSaleInvoiceDto.prototype, "projectId", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiProperty)({
        description: 'Whether tax is inclusive',
        required: false,
        example: false,
    }),
    __metadata("design:type", Boolean)
], CommandSaleInvoiceDto.prototype, "isInclusiveTax", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => ItemEntry_dto_1.ItemEntryDto),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, swagger_1.ApiProperty)({
        description: 'Invoice line items',
        type: [ItemEntry_dto_1.ItemEntryDto],
        minItems: 1,
    }),
    __metadata("design:type", Array)
], CommandSaleInvoiceDto.prototype, "entries", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({ description: 'PDF template ID', required: false, example: 1 }),
    __metadata("design:type", Number)
], CommandSaleInvoiceDto.prototype, "pdfTemplateId", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => PaymentMethodDto),
    (0, swagger_1.ApiProperty)({
        description: 'Payment methods',
        type: [PaymentMethodDto],
        required: false,
    }),
    __metadata("design:type", Array)
], CommandSaleInvoiceDto.prototype, "paymentMethods", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({ description: 'Discount value', required: false, example: 10 }),
    __metadata("design:type", Number)
], CommandSaleInvoiceDto.prototype, "discount", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(DiscountType),
    (0, swagger_1.ApiProperty)({
        description: 'Discount type',
        enum: DiscountType,
        required: false,
        example: DiscountType.Percentage,
    }),
    __metadata("design:type", String)
], CommandSaleInvoiceDto.prototype, "discountType", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'Adjustment amount',
        required: false,
        example: 5,
    }),
    __metadata("design:type", Number)
], CommandSaleInvoiceDto.prototype, "adjustment", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({
        description: 'ID of the estimate this invoice is created from',
        required: false,
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandSaleInvoiceDto.prototype, "fromEstimateId", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AttachmentDto),
    (0, swagger_1.ApiProperty)({
        description: 'The attachments of the sale receipt',
        example: [{ key: '123456' }],
    }),
    __metadata("design:type", Array)
], CommandSaleInvoiceDto.prototype, "attachments", void 0);
class CreateSaleInvoiceDto extends CommandSaleInvoiceDto {
}
exports.CreateSaleInvoiceDto = CreateSaleInvoiceDto;
class EditSaleInvoiceDto extends CommandSaleInvoiceDto {
}
exports.EditSaleInvoiceDto = EditSaleInvoiceDto;
//# sourceMappingURL=SaleInvoice.dto.js.map