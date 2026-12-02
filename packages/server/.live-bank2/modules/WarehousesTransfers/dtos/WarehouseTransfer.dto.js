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
exports.EditWarehouseTransferDto = exports.CreateWarehouseTransferDto = exports.CommandWarehouseTransferDto = exports.WarehouseTransferEntryDto = void 0;
const Validators_1 = require("../../../common/decorators/Validators");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class WarehouseTransferEntryDto {
}
exports.WarehouseTransferEntryDto = WarehouseTransferEntryDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], WarehouseTransferEntryDto.prototype, "index", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], WarehouseTransferEntryDto.prototype, "itemId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WarehouseTransferEntryDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], WarehouseTransferEntryDto.prototype, "quantity", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDecimal)(),
    __metadata("design:type", Number)
], WarehouseTransferEntryDto.prototype, "cost", void 0);
class CommandWarehouseTransferDto {
    constructor() {
        this.transferInitiated = false;
        this.transferDelivered = false;
    }
}
exports.CommandWarehouseTransferDto = CommandWarehouseTransferDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the warehouse to transfer from',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandWarehouseTransferDto.prototype, "fromWarehouseId", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({
        description: 'The id of the warehouse to transfer to',
        example: 2,
    }),
    __metadata("design:type", Number)
], CommandWarehouseTransferDto.prototype, "toWarehouseId", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsDateString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The date of the warehouse transfer',
        example: '2021-01-01',
    }),
    __metadata("design:type", Date)
], CommandWarehouseTransferDto.prototype, "date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The transaction number of the warehouse transfer',
        example: '123456',
    }),
    __metadata("design:type", String)
], CommandWarehouseTransferDto.prototype, "transactionNumber", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'Whether the warehouse transfer has been initiated',
        example: false,
    }),
    __metadata("design:type", Boolean)
], CommandWarehouseTransferDto.prototype, "transferInitiated", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'Whether the warehouse transfer has been delivered',
        example: false,
    }),
    __metadata("design:type", Boolean)
], CommandWarehouseTransferDto.prototype, "transferDelivered", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => WarehouseTransferEntryDto),
    (0, swagger_1.ApiProperty)({
        description: 'The entries of the warehouse transfer',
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
], CommandWarehouseTransferDto.prototype, "entries", void 0);
class CreateWarehouseTransferDto extends CommandWarehouseTransferDto {
}
exports.CreateWarehouseTransferDto = CreateWarehouseTransferDto;
class EditWarehouseTransferDto extends CommandWarehouseTransferDto {
}
exports.EditWarehouseTransferDto = EditWarehouseTransferDto;
//# sourceMappingURL=WarehouseTransfer.dto.js.map