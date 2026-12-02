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
exports.EditSaleReceiptDto = exports.CreateSaleReceiptDto = exports.CommandSaleReceiptDto = void 0;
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
class SaleReceiptEntryDto extends ItemEntry_dto_1.ItemEntryDto {
}
class AttachmentDto {
}
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AttachmentDto.prototype, "key", void 0);
class CommandSaleReceiptDto {
    constructor() {
        this.closed = false;
    }
}
exports.CommandSaleReceiptDto = CommandSaleReceiptDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the customer',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandSaleReceiptDto.prototype, "customerId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    (0, swagger_1.ApiProperty)({
        description: 'The exchange rate of the sale receipt',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandSaleReceiptDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ description: 'The id of the deposit account', example: 1 }),
    __metadata("design:type", Number)
], CommandSaleReceiptDto.prototype, "depositAccountId", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The date of the sale receipt',
        example: '2021-01-01',
    }),
    __metadata("design:type", Date)
], CommandSaleReceiptDto.prototype, "receiptDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The receipt number of the sale receipt',
        example: '123456',
    }),
    __metadata("design:type", String)
], CommandSaleReceiptDto.prototype, "receiptNumber", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The reference number of the sale receipt',
        example: '123456',
    }),
    __metadata("design:type", String)
], CommandSaleReceiptDto.prototype, "referenceNo", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiProperty)({
        description: 'Whether the sale receipt is closed',
        example: false,
    }),
    __metadata("design:type", Boolean)
], CommandSaleReceiptDto.prototype, "closed", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, Validators_1.ToNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the warehouse',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandSaleReceiptDto.prototype, "warehouseId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the branch',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandSaleReceiptDto.prototype, "branchId", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => SaleReceiptEntryDto),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, swagger_1.ApiProperty)({
        description: 'The entries of the sale receipt',
        example: [{ key: '123456' }],
    }),
    __metadata("design:type", Array)
], CommandSaleReceiptDto.prototype, "entries", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The receipt message of the sale receipt',
        example: '123456',
    }),
    __metadata("design:type", String)
], CommandSaleReceiptDto.prototype, "receiptMessage", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The statement of the sale receipt',
        example: '123456',
    }),
    __metadata("design:type", String)
], CommandSaleReceiptDto.prototype, "statement", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AttachmentDto),
    (0, swagger_1.ApiProperty)({
        description: 'The attachments of the sale receipt',
        example: [{ key: '123456' }],
    }),
    __metadata("design:type", Array)
], CommandSaleReceiptDto.prototype, "attachments", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the pdf template',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandSaleReceiptDto.prototype, "pdfTemplateId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The discount of the sale receipt',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandSaleReceiptDto.prototype, "discount", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(DiscountType),
    (0, swagger_1.ApiProperty)({
        description: 'The discount type of the sale receipt',
        example: DiscountType.Percentage,
    }),
    __metadata("design:type", String)
], CommandSaleReceiptDto.prototype, "discountType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The adjustment of the sale receipt',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandSaleReceiptDto.prototype, "adjustment", void 0);
class CreateSaleReceiptDto extends CommandSaleReceiptDto {
}
exports.CreateSaleReceiptDto = CreateSaleReceiptDto;
class EditSaleReceiptDto extends CommandSaleReceiptDto {
}
exports.EditSaleReceiptDto = EditSaleReceiptDto;
//# sourceMappingURL=SaleReceipt.dto.js.map