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
exports.EditItemCategoryDto = exports.CreateItemCategoryDto = void 0;
const Validators_1 = require("../../../common/decorators/Validators");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_validator_2 = require("class-validator");
const class_validator_3 = require("class-validator");
class CommandItemCategoryDto {
}
__decorate([
    (0, class_validator_2.IsString)(),
    (0, class_validator_3.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ example: 'Category name', description: 'The category name' }),
    __metadata("design:type", String)
], CommandItemCategoryDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_2.IsString)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        example: 'Category description',
        description: 'The category description',
    }),
    __metadata("design:type", String)
], CommandItemCategoryDto.prototype, "description", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ example: 1, description: 'The cost account ID' }),
    __metadata("design:type", Number)
], CommandItemCategoryDto.prototype, "costAccountId", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ example: 1, description: 'The sell account ID' }),
    __metadata("design:type", Number)
], CommandItemCategoryDto.prototype, "sellAccountId", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ example: 1, description: 'The inventory account ID' }),
    __metadata("design:type", Number)
], CommandItemCategoryDto.prototype, "inventoryAccountId", void 0);
__decorate([
    (0, class_validator_2.IsString)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ example: 'FIFO', description: 'The cost method' }),
    __metadata("design:type", String)
], CommandItemCategoryDto.prototype, "costMethod", void 0);
class CreateItemCategoryDto extends CommandItemCategoryDto {
}
exports.CreateItemCategoryDto = CreateItemCategoryDto;
class EditItemCategoryDto extends CommandItemCategoryDto {
}
exports.EditItemCategoryDto = EditItemCategoryDto;
//# sourceMappingURL=ItemCategory.dto.js.map