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
exports.ViewResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const ViewColumn_model_1 = require("../models/ViewColumn.model");
const RoleResponse_dto_1 = require("./RoleResponse.dto");
class ViewResponseDto {
}
exports.ViewResponseDto = ViewResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The unique identifier of the view' }),
    __metadata("design:type", Number)
], ViewResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The name of the view' }),
    __metadata("design:type", String)
], ViewResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The slug of the view' }),
    __metadata("design:type", String)
], ViewResponseDto.prototype, "slug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the view is predefined' }),
    __metadata("design:type", Boolean)
], ViewResponseDto.prototype, "predefined", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The resource model associated with the view' }),
    __metadata("design:type", String)
], ViewResponseDto.prototype, "resourceModel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the view is marked as favourite' }),
    __metadata("design:type", Boolean)
], ViewResponseDto.prototype, "favourite", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The roles logic expression for the view' }),
    __metadata("design:type", String)
], ViewResponseDto.prototype, "rolesLogicExpression", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [RoleResponse_dto_1.RoleResponseDto],
        description: 'The roles associated with the view',
    }),
    __metadata("design:type", Array)
], ViewResponseDto.prototype, "roles", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [ViewColumn_model_1.ViewColumn],
        description: 'The columns associated with the view',
    }),
    __metadata("design:type", Array)
], ViewResponseDto.prototype, "columns", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The creation timestamp' }),
    __metadata("design:type", Date)
], ViewResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The last update timestamp' }),
    __metadata("design:type", Date)
], ViewResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=ViewResponse.dto.js.map