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
exports.EditRoleDto = exports.CreateRoleDto = exports.EditRolePermissionDto = exports.CreateRolePermissionDto = exports.CommandRolePermissionDto = void 0;
const Validators_1 = require("../../../common/decorators/Validators");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class CommandRolePermissionDto {
}
exports.CommandRolePermissionDto = CommandRolePermissionDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        example: 'subject',
        description: 'The subject of the permission',
    }),
    __metadata("design:type", String)
], CommandRolePermissionDto.prototype, "subject", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        example: 'read',
        description: 'The action of the permission',
    }),
    __metadata("design:type", String)
], CommandRolePermissionDto.prototype, "ability", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        example: true,
        description: 'The value of the permission',
    }),
    __metadata("design:type", Boolean)
], CommandRolePermissionDto.prototype, "value", void 0);
class CreateRolePermissionDto extends CommandRolePermissionDto {
}
exports.CreateRolePermissionDto = CreateRolePermissionDto;
class EditRolePermissionDto extends CommandRolePermissionDto {
}
exports.EditRolePermissionDto = EditRolePermissionDto;
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, Validators_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The permission ID',
    }),
    __metadata("design:type", Number)
], EditRolePermissionDto.prototype, "permissionId", void 0);
class CommandRoleDto {
}
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        example: 'admin',
        description: 'The name of the role',
    }),
    __metadata("design:type", String)
], CommandRoleDto.prototype, "roleName", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        example: 'Administrator',
        description: 'The description of the role',
    }),
    __metadata("design:type", String)
], CommandRoleDto.prototype, "roleDescription", void 0);
class CreateRoleDto extends CommandRoleDto {
}
exports.CreateRoleDto = CreateRoleDto;
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => CreateRolePermissionDto),
    (0, swagger_1.ApiProperty)({
        type: [CreateRolePermissionDto],
        description: 'The permissions of the role',
    }),
    __metadata("design:type", Array)
], CreateRoleDto.prototype, "permissions", void 0);
class EditRoleDto extends CommandRoleDto {
}
exports.EditRoleDto = EditRoleDto;
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => EditRolePermissionDto),
    (0, swagger_1.ApiProperty)({
        type: [EditRolePermissionDto],
        description: 'The permissions of the role',
    }),
    __metadata("design:type", Array)
], EditRoleDto.prototype, "permissions", void 0);
//# sourceMappingURL=Role.dto.js.map