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
exports.EditAccountDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const Validators_1 = require("../../common/decorators/Validators");
class EditAccountDTO {
}
exports.EditAccountDTO = EditAccountDTO;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(3),
    (0, class_validator_1.MaxLength)(255),
    (0, swagger_1.ApiProperty)({
        description: 'The name of the account',
        example: 'Bank Account',
    }),
    __metadata("design:type", String)
], EditAccountDTO.prototype, "name", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(3),
    (0, class_validator_1.MaxLength)(6),
    (0, swagger_1.ApiProperty)({
        description: 'The code of the account',
        example: '123456',
    }),
    __metadata("design:type", String)
], EditAccountDTO.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(3),
    (0, class_validator_1.MaxLength)(255),
    (0, swagger_1.ApiProperty)({
        description: 'The type of the account',
        example: 'Bank Account',
    }),
    __metadata("design:type", String)
], EditAccountDTO.prototype, "accountType", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The description of the account',
        example: 'This is a description',
    }),
    __metadata("design:type", String)
], EditAccountDTO.prototype, "description", void 0);
__decorate([
    (0, Validators_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'The parent account ID of the account',
        example: 1,
    }),
    __metadata("design:type", Number)
], EditAccountDTO.prototype, "parentAccountId", void 0);
//# sourceMappingURL=EditAccount.dto.js.map