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
exports.EditVendorCreditDto = exports.CreateVendorCreditDto = exports.CommandVendorCreditDto = exports.VendorCreditEntryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const Validators_1 = require("../../../common/decorators/Validators");
const ItemEntry_dto_1 = require("../../TransactionItemEntry/dto/ItemEntry.dto");
var DiscountType;
(function (DiscountType) {
    DiscountType["Percentage"] = "percentage";
    DiscountType["Amount"] = "amount";
})(DiscountType || (DiscountType = {}));
class VendorCreditEntryDto extends ItemEntry_dto_1.ItemEntryDto {
}
exports.VendorCreditEntryDto = VendorCreditEntryDto;
class AttachmentDto {
}
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], AttachmentDto.prototype, "key", void 0);
class CommandVendorCreditDto {
    constructor() {
        this.open = false;
    }
}
exports.CommandVendorCreditDto = CommandVendorCreditDto;
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the vendor',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandVendorCreditDto.prototype, "vendorId", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The exchange rate of the vendor credit',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandVendorCreditDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ description: 'The vendor credit number', example: '123456' }),
    __metadata("design:type", String)
], CommandVendorCreditDto.prototype, "vendorCreditNumber", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The reference number of the vendor credit',
        example: '123456',
    }),
    __metadata("design:type", String)
], CommandVendorCreditDto.prototype, "referenceNo", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The date of the vendor credit',
        example: '2021-01-01',
    }),
    __metadata("design:type", String)
], CommandVendorCreditDto.prototype, "vendorCreditDate", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The note of the vendor credit',
        example: '123456',
    }),
    __metadata("design:type", String)
], CommandVendorCreditDto.prototype, "note", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, swagger_1.ApiProperty)({
        description: 'The open status of the vendor credit',
        example: true,
    }),
    __metadata("design:type", Boolean)
], CommandVendorCreditDto.prototype, "open", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The warehouse id of the vendor credit',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandVendorCreditDto.prototype, "warehouseId", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The branch id of the vendor credit',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandVendorCreditDto.prototype, "branchId", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => VendorCreditEntryDto),
    (0, swagger_1.ApiProperty)({
        description: 'The entries of the vendor credit',
        example: [
            {
                itemId: 1,
                quantity: 1,
                unitPrice: 1,
                discount: 1,
                discountType: DiscountType.Percentage,
                accountId: 1,
                amount: 1,
            },
        ],
    }),
    __metadata("design:type", Array)
], CommandVendorCreditDto.prototype, "entries", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AttachmentDto),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The attachments of the vendor credit',
        example: [{ key: '123456' }],
    }),
    __metadata("design:type", Array)
], CommandVendorCreditDto.prototype, "attachments", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The discount of the vendor credit',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandVendorCreditDto.prototype, "discount", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(DiscountType),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The discount type of the vendor credit',
        example: DiscountType.Percentage,
    }),
    __metadata("design:type", String)
], CommandVendorCreditDto.prototype, "discountType", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The adjustment of the vendor credit',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandVendorCreditDto.prototype, "adjustment", void 0);
class CreateVendorCreditDto extends CommandVendorCreditDto {
}
exports.CreateVendorCreditDto = CreateVendorCreditDto;
class EditVendorCreditDto extends CommandVendorCreditDto {
}
exports.EditVendorCreditDto = EditVendorCreditDto;
//# sourceMappingURL=VendorCredit.dto.js.map