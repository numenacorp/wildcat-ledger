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
exports.EditSaleEstimateDto = exports.CreateSaleEstimateDto = exports.CommandSaleEstimateDto = void 0;
const ItemEntry_dto_1 = require("../../TransactionItemEntry/dto/ItemEntry.dto");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const Validators_1 = require("../../../common/decorators/Validators");
var DiscountType;
(function (DiscountType) {
    DiscountType["Percentage"] = "percentage";
    DiscountType["Amount"] = "amount";
})(DiscountType || (DiscountType = {}));
class SaleEstimateEntryDto extends ItemEntry_dto_1.ItemEntryDto {
}
class AttachmentDto {
}
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AttachmentDto.prototype, "key", void 0);
class CommandSaleEstimateDto {
    constructor() {
        this.delivered = false;
        this.discountType = DiscountType.Amount;
    }
}
exports.CommandSaleEstimateDto = CommandSaleEstimateDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({ description: 'The id of the customer', example: 1 }),
    __metadata("design:type", Number)
], CommandSaleEstimateDto.prototype, "customerId", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsDateString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The date of the estimate',
        example: '2021-01-01',
    }),
    __metadata("design:type", Date)
], CommandSaleEstimateDto.prototype, "estimateDate", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsDateString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The expiration date of the estimate',
        example: '2021-01-01',
    }),
    __metadata("design:type", Date)
], CommandSaleEstimateDto.prototype, "expirationDate", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The reference of the estimate',
        example: '123456',
    }),
    __metadata("design:type", String)
], CommandSaleEstimateDto.prototype, "reference", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, Validators_1.IsOptional)(),
    __metadata("design:type", String)
], CommandSaleEstimateDto.prototype, "estimateNumber", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, Validators_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CommandSaleEstimateDto.prototype, "delivered", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0.01),
    (0, swagger_1.ApiProperty)({ description: 'The exchange rate of the estimate', example: 1 }),
    __metadata("design:type", Number)
], CommandSaleEstimateDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({ description: 'The id of the warehouse', example: 1 }),
    __metadata("design:type", Number)
], CommandSaleEstimateDto.prototype, "warehouseId", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({ description: 'The id of the branch', example: 1 }),
    __metadata("design:type", Number)
], CommandSaleEstimateDto.prototype, "branchId", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => SaleEstimateEntryDto),
    (0, swagger_1.ApiProperty)({
        description: 'The entries of the estimate',
        example: [
            {
                index: 1,
                itemId: 1,
                description: 'This is a description',
                quantity: 100,
                cost: 100,
            },
        ],
    }),
    __metadata("design:type", Array)
], CommandSaleEstimateDto.prototype, "entries", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The note of the estimate',
        example: 'This is a note',
    }),
    __metadata("design:type", String)
], CommandSaleEstimateDto.prototype, "note", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The terms and conditions of the estimate',
        example: 'This is a terms and conditions',
    }),
    __metadata("design:type", String)
], CommandSaleEstimateDto.prototype, "termsConditions", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsEmail)(),
    (0, swagger_1.ApiProperty)({
        description: 'The email to send the estimate to',
        example: 'test@test.com',
    }),
    __metadata("design:type", String)
], CommandSaleEstimateDto.prototype, "sendToEmail", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AttachmentDto),
    (0, swagger_1.ApiProperty)({
        description: 'The attachments of the estimate',
        example: [
            {
                key: '123456',
            },
        ],
    }),
    __metadata("design:type", Array)
], CommandSaleEstimateDto.prototype, "attachments", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the pdf template',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandSaleEstimateDto.prototype, "pdfTemplateId", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The discount of the estimate',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandSaleEstimateDto.prototype, "discount", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(DiscountType),
    (0, swagger_1.ApiProperty)({
        description: 'The type of the discount',
        example: DiscountType.Amount,
    }),
    __metadata("design:type", String)
], CommandSaleEstimateDto.prototype, "discountType", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The adjustment of the estimate',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandSaleEstimateDto.prototype, "adjustment", void 0);
class CreateSaleEstimateDto extends CommandSaleEstimateDto {
}
exports.CreateSaleEstimateDto = CreateSaleEstimateDto;
class EditSaleEstimateDto extends CommandSaleEstimateDto {
}
exports.EditSaleEstimateDto = EditSaleEstimateDto;
//# sourceMappingURL=SaleEstimate.dto.js.map