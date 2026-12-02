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
exports.BulkSendInviteUserDto = exports.BulkInviteItemDto = exports.SendInviteUserDto = exports.InviteUserDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const password_policy_1 = require("../../Auth/password.policy");
let InviteUserDto = class InviteUserDto {
};
exports.InviteUserDto = InviteUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'First name of the user to invite',
        example: 'John',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], InviteUserDto.prototype, "firstName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Last name of the user to invite',
        example: 'Doe',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], InviteUserDto.prototype, "lastName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Password for the invited user',
        example: 'StrongPassword123!',
    }),
    (0, password_policy_1.IsValidPassword)(),
    __metadata("design:type", String)
], InviteUserDto.prototype, "password", void 0);
exports.InviteUserDto = InviteUserDto = __decorate([
    (0, swagger_1.ApiExtraModels)()
], InviteUserDto);
let SendInviteUserDto = class SendInviteUserDto {
};
exports.SendInviteUserDto = SendInviteUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Email address of the user to invite',
        example: 'john.doe@example.com',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], SendInviteUserDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Role ID to assign to the invited user',
        example: 2,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], SendInviteUserDto.prototype, "roleId", void 0);
exports.SendInviteUserDto = SendInviteUserDto = __decorate([
    (0, swagger_1.ApiExtraModels)()
], SendInviteUserDto);
let BulkInviteItemDto = class BulkInviteItemDto {
};
exports.BulkInviteItemDto = BulkInviteItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Email address of the user to invite',
        example: 'john.doe@example.com',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], BulkInviteItemDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Role ID to assign to the invited user',
        example: 2,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", Number)
], BulkInviteItemDto.prototype, "roleId", void 0);
exports.BulkInviteItemDto = BulkInviteItemDto = __decorate([
    (0, swagger_1.ApiExtraModels)()
], BulkInviteItemDto);
let BulkSendInviteUserDto = class BulkSendInviteUserDto {
};
exports.BulkSendInviteUserDto = BulkSendInviteUserDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'List of users to invite',
        type: [BulkInviteItemDto],
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => BulkInviteItemDto),
    __metadata("design:type", Array)
], BulkSendInviteUserDto.prototype, "invites", void 0);
exports.BulkSendInviteUserDto = BulkSendInviteUserDto = __decorate([
    (0, swagger_1.ApiExtraModels)()
], BulkSendInviteUserDto);
//# sourceMappingURL=InviteUser.dto.js.map