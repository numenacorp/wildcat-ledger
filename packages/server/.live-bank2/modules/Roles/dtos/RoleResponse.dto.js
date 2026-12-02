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
exports.RoleResponseDto = exports.RolePermissionResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
class RolePermissionResponseDto {
}
exports.RolePermissionResponseDto = RolePermissionResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The permission ID',
    }),
    __metadata("design:type", Number)
], RolePermissionResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'read',
        description: 'The action/ability of the permission',
    }),
    __metadata("design:type", String)
], RolePermissionResponseDto.prototype, "ability", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'item',
        description: 'The subject of the permission',
    }),
    __metadata("design:type", String)
], RolePermissionResponseDto.prototype, "subject", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: true,
        description: 'The value of the permission',
    }),
    __metadata("design:type", Boolean)
], RolePermissionResponseDto.prototype, "value", void 0);
let RoleResponseDto = class RoleResponseDto {
};
exports.RoleResponseDto = RoleResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'Unique identifier of the role',
    }),
    __metadata("design:type", Number)
], RoleResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'admin',
        description: 'The slug of the role',
    }),
    __metadata("design:type", String)
], RoleResponseDto.prototype, "slug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Administrator',
        description: 'The name of the role',
    }),
    __metadata("design:type", String)
], RoleResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Administrator role with all permissions',
        description: 'The description of the role',
    }),
    __metadata("design:type", String)
], RoleResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: false,
        description: 'Indicates if the role is predefined',
    }),
    __metadata("design:type", Boolean)
], RoleResponseDto.prototype, "predefined", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [RolePermissionResponseDto],
        description: 'List of permissions associated with the role',
        example: [
            { ability: 'read', subject: 'item', value: true },
            { ability: 'edit', subject: 'item', value: false },
        ],
    }),
    (0, class_transformer_1.Type)(() => RolePermissionResponseDto),
    __metadata("design:type", Array)
], RoleResponseDto.prototype, "permissions", void 0);
exports.RoleResponseDto = RoleResponseDto = __decorate([
    (0, swagger_1.ApiExtraModels)(RolePermissionResponseDto)
], RoleResponseDto);
//# sourceMappingURL=RoleResponse.dto.js.map