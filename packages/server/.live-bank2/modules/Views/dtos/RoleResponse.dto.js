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
exports.RoleResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class RoleResponseDto {
}
exports.RoleResponseDto = RoleResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The unique identifier of the role' }),
    __metadata("design:type", Number)
], RoleResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The index of the role' }),
    __metadata("design:type", Number)
], RoleResponseDto.prototype, "index", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The field key associated with the role' }),
    __metadata("design:type", String)
], RoleResponseDto.prototype, "fieldKey", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The comparator used for the role (equals, not_equal, contains, not_contain)',
    }),
    __metadata("design:type", String)
], RoleResponseDto.prototype, "comparator", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The value to compare against' }),
    __metadata("design:type", String)
], RoleResponseDto.prototype, "value", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The ID of the view this role belongs to' }),
    __metadata("design:type", Number)
], RoleResponseDto.prototype, "viewId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The creation timestamp' }),
    __metadata("design:type", Date)
], RoleResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The last update timestamp' }),
    __metadata("design:type", Date)
], RoleResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=RoleResponse.dto.js.map