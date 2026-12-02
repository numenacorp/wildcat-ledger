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
exports.CreateQuickInventoryAdjustmentDto = exports.CommandQuickInventoryAdjustmentDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const Validators_1 = require("../../../common/decorators/Validators");
const parse_boolean_1 = require("../../../utils/parse-boolean");
var IAdjustmentTypes;
(function (IAdjustmentTypes) {
    IAdjustmentTypes["INCREMENT"] = "increment";
    IAdjustmentTypes["DECREMENT"] = "decrement";
})(IAdjustmentTypes || (IAdjustmentTypes = {}));
class CommandQuickInventoryAdjustmentDto {
}
exports.CommandQuickInventoryAdjustmentDto = CommandQuickInventoryAdjustmentDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Date of the inventory adjustment' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", Date)
], CommandQuickInventoryAdjustmentDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Type of adjustment', enum: IAdjustmentTypes }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsEnum)(IAdjustmentTypes),
    __metadata("design:type", String)
], CommandQuickInventoryAdjustmentDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID of the adjustment account' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CommandQuickInventoryAdjustmentDto.prototype, "adjustmentAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Reason for the adjustment' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CommandQuickInventoryAdjustmentDto.prototype, "reason", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Description of the adjustment' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CommandQuickInventoryAdjustmentDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Reference number' }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CommandQuickInventoryAdjustmentDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID of the item being adjusted' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CommandQuickInventoryAdjustmentDto.prototype, "itemId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Quantity to adjust' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CommandQuickInventoryAdjustmentDto.prototype, "quantity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Cost of the item' }),
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CommandQuickInventoryAdjustmentDto.prototype, "cost", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether to publish the adjustment immediately' }),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_transformer_1.Transform)((param) => (0, parse_boolean_1.parseBoolean)(param.value, false)),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CommandQuickInventoryAdjustmentDto.prototype, "publish", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID of the warehouse (optional)' }),
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CommandQuickInventoryAdjustmentDto.prototype, "warehouseId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ID of the branch (optional)' }),
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CommandQuickInventoryAdjustmentDto.prototype, "branchId", void 0);
class CreateQuickInventoryAdjustmentDto extends CommandQuickInventoryAdjustmentDto {
}
exports.CreateQuickInventoryAdjustmentDto = CreateQuickInventoryAdjustmentDto;
//# sourceMappingURL=CreateQuickInventoryAdjustment.dto.js.map