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
exports.EditWarehouseDto = exports.CreateWarehouseDto = exports.CommandWarehouseDto = void 0;
const Validators_1 = require("../../../common/decorators/Validators");
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_validator_2 = require("class-validator");
const class_validator_3 = require("class-validator");
class CommandWarehouseDto {
}
exports.CommandWarehouseDto = CommandWarehouseDto;
__decorate([
    (0, class_validator_3.IsString)(),
    (0, class_validator_2.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ description: 'The name of the warehouse' }),
    __metadata("design:type", String)
], CommandWarehouseDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ description: 'Whether the warehouse is primary' }),
    __metadata("design:type", Boolean)
], CommandWarehouseDto.prototype, "primary", void 0);
__decorate([
    (0, class_validator_3.IsString)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ description: 'The code of the warehouse' }),
    __metadata("design:type", String)
], CommandWarehouseDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_3.IsString)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ description: 'The address of the warehouse' }),
    __metadata("design:type", String)
], CommandWarehouseDto.prototype, "address", void 0);
__decorate([
    (0, class_validator_3.IsString)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ description: 'The city of the warehouse' }),
    __metadata("design:type", String)
], CommandWarehouseDto.prototype, "city", void 0);
__decorate([
    (0, class_validator_3.IsString)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ description: 'The country of the warehouse' }),
    __metadata("design:type", String)
], CommandWarehouseDto.prototype, "country", void 0);
__decorate([
    (0, class_validator_3.IsString)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ description: 'The phone number of the warehouse' }),
    __metadata("design:type", String)
], CommandWarehouseDto.prototype, "phoneNumber", void 0);
__decorate([
    (0, class_validator_1.IsEmail)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ description: 'The email of the warehouse' }),
    __metadata("design:type", String)
], CommandWarehouseDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsUrl)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ description: 'The website of the warehouse' }),
    __metadata("design:type", String)
], CommandWarehouseDto.prototype, "website", void 0);
class CreateWarehouseDto extends CommandWarehouseDto {
}
exports.CreateWarehouseDto = CreateWarehouseDto;
class EditWarehouseDto extends CommandWarehouseDto {
}
exports.EditWarehouseDto = EditWarehouseDto;
//# sourceMappingURL=Warehouse.dto.js.map