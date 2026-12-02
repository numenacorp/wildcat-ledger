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
exports.EditBillDto = exports.CreateBillDto = exports.CommandBillDto = exports.BillEntryDto = void 0;
const Validators_1 = require("../../../common/decorators/Validators");
const ItemEntry_dto_1 = require("../../TransactionItemEntry/dto/ItemEntry.dto");
const class_transformer_1 = require("class-transformer");
const parse_boolean_1 = require("../../../utils/parse-boolean");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
var DiscountType;
(function (DiscountType) {
    DiscountType["Percentage"] = "percentage";
    DiscountType["Amount"] = "amount";
})(DiscountType || (DiscountType = {}));
class BillEntryDto extends ItemEntry_dto_1.ItemEntryDto {
}
exports.BillEntryDto = BillEntryDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Flag indicating whether the entry contributes to landed cost',
        example: true,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    __metadata("design:type", Boolean)
], BillEntryDto.prototype, "landedCost", void 0);
class AttachmentDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Storage key of the attachment file',
        example: 'attachments/bills/receipt.pdf',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], AttachmentDto.prototype, "key", void 0);
class CommandBillDto {
    constructor() {
        this.open = false;
        this.isInclusiveTax = false;
        this.discountType = DiscountType.Amount;
    }
}
exports.CommandBillDto = CommandBillDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Unique bill number',
        example: 'BILL-2024-001',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CommandBillDto.prototype, "billNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Reference number',
        example: 'PO-2024-001',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CommandBillDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date the bill was issued',
        example: '2024-03-15',
    }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Date)
], CommandBillDto.prototype, "billDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Date the bill is due',
        example: '2024-04-15',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Date)
], CommandBillDto.prototype, "dueDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vendor identifier',
        example: 1001,
    }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], CommandBillDto.prototype, "vendorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Exchange rate applied to bill amounts',
        example: 1.25,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CommandBillDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Warehouse identifier',
        example: 101,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CommandBillDto.prototype, "warehouseId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Branch identifier',
        example: 201,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CommandBillDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Project identifier',
        example: 301,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CommandBillDto.prototype, "projectId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Additional notes about the bill',
        example: 'Office supplies and equipment for Q2 2024',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CommandBillDto.prototype, "note", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Indicates if the bill is open',
        example: true,
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CommandBillDto.prototype, "open", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Indicates if tax is inclusive in prices',
        example: false,
        required: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CommandBillDto.prototype, "isInclusiveTax", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Bill line items',
        type: () => BillEntryDto,
        isArray: true,
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => BillEntryDto),
    (0, class_validator_1.ArrayMinSize)(1),
    __metadata("design:type", Array)
], CommandBillDto.prototype, "entries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'File attachments associated with the bill',
        type: () => AttachmentDto,
        isArray: true,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AttachmentDto),
    __metadata("design:type", Array)
], CommandBillDto.prototype, "attachments", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Type of discount applied',
        example: DiscountType.Amount,
        enum: DiscountType,
        required: false,
    }),
    (0, class_validator_1.IsEnum)(DiscountType),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CommandBillDto.prototype, "discountType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Discount value',
        example: 100,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CommandBillDto.prototype, "discount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Adjustment value',
        example: 50,
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CommandBillDto.prototype, "adjustment", void 0);
class CreateBillDto extends CommandBillDto {
}
exports.CreateBillDto = CreateBillDto;
class EditBillDto extends CommandBillDto {
}
exports.EditBillDto = EditBillDto;
//# sourceMappingURL=Bill.dto.js.map