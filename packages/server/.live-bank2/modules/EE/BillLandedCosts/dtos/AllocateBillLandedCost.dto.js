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
exports.AllocateBillLandedCostDto = exports.AllocateBillLandedCostItemDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const Validators_1 = require("../../../../common/decorators/Validators");
class AllocateBillLandedCostItemDto {
}
exports.AllocateBillLandedCostItemDto = AllocateBillLandedCostItemDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, Validators_1.ToNumber)(),
    __metadata("design:type", Number)
], AllocateBillLandedCostItemDto.prototype, "entryId", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, Validators_1.ToNumber)(),
    __metadata("design:type", Number)
], AllocateBillLandedCostItemDto.prototype, "cost", void 0);
class AllocateBillLandedCostDto {
}
exports.AllocateBillLandedCostDto = AllocateBillLandedCostDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, Validators_1.ToNumber)(),
    __metadata("design:type", Number)
], AllocateBillLandedCostDto.prototype, "transactionId", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['Expense', 'Bill']),
    __metadata("design:type", String)
], AllocateBillLandedCostDto.prototype, "transactionType", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], AllocateBillLandedCostDto.prototype, "transactionEntryId", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['value', 'quantity']),
    __metadata("design:type", String)
], AllocateBillLandedCostDto.prototype, "allocationMethod", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AllocateBillLandedCostDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AllocateBillLandedCostItemDto),
    __metadata("design:type", Array)
], AllocateBillLandedCostDto.prototype, "items", void 0);
//# sourceMappingURL=AllocateBillLandedCost.dto.js.map