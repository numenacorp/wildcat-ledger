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
exports.UserDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class UserDto {
}
exports.UserDto = UserDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The user ID', example: 1 }),
    __metadata("design:type", Number)
], UserDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The first name', example: 'John' }),
    __metadata("design:type", String)
], UserDto.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The last name', example: 'Doe' }),
    __metadata("design:type", String)
], UserDto.prototype, "lastName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The email address',
        example: 'john@example.com',
    }),
    __metadata("design:type", String)
], UserDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the user is active', example: true }),
    __metadata("design:type", Boolean)
], UserDto.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The system user ID', example: 10 }),
    __metadata("design:type", Number)
], UserDto.prototype, "systemUserId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The role name', example: 'Administrator' }),
    __metadata("design:type", String)
], UserDto.prototype, "roleName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The role description',
        example: 'Full access to all features',
    }),
    __metadata("design:type", String)
], UserDto.prototype, "roleDescription", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The role slug', example: 'administrator' }),
    __metadata("design:type", String)
], UserDto.prototype, "roleSlug", void 0);
//# sourceMappingURL=UserResponse.dto.js.map