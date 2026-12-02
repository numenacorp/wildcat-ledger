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
exports.GetDashboardBootMetaResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class RoleAbilityResponseDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The subject of the ability',
        example: 'all',
    }),
    __metadata("design:type", String)
], RoleAbilityResponseDto.prototype, "subject", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The action permitted for the subject',
        example: 'manage',
    }),
    __metadata("design:type", String)
], RoleAbilityResponseDto.prototype, "action", void 0);
class DashboardFeatureResponseDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The name of the feature',
        example: 'warehouses',
    }),
    __metadata("design:type", String)
], DashboardFeatureResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the feature is accessible for the tenant',
        example: true,
    }),
    __metadata("design:type", Boolean)
], DashboardFeatureResponseDto.prototype, "isAccessible", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The default accessibility of the feature',
        example: false,
    }),
    __metadata("design:type", Boolean)
], DashboardFeatureResponseDto.prototype, "defaultAccessible", void 0);
let GetDashboardBootMetaResponseDto = class GetDashboardBootMetaResponseDto {
};
exports.GetDashboardBootMetaResponseDto = GetDashboardBootMetaResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'List of abilities for the current user',
        type: [RoleAbilityResponseDto],
        example: [
            { subject: 'all', action: 'manage' },
            { subject: 'invoices', action: 'read' },
        ],
    }),
    __metadata("design:type", Array)
], GetDashboardBootMetaResponseDto.prototype, "abilities", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'List of features and their accessibility',
        type: [DashboardFeatureResponseDto],
        example: [
            { name: 'warehouses', isAccessible: true, defaultAccessible: false },
            { name: 'branches', isAccessible: false, defaultAccessible: false },
        ],
    }),
    __metadata("design:type", Array)
], GetDashboardBootMetaResponseDto.prototype, "features", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the app is running on Bigcapital Cloud',
        example: true,
    }),
    __metadata("design:type", Boolean)
], GetDashboardBootMetaResponseDto.prototype, "isBigcapitalCloud", void 0);
exports.GetDashboardBootMetaResponseDto = GetDashboardBootMetaResponseDto = __decorate([
    (0, swagger_1.ApiExtraModels)(RoleAbilityResponseDto, DashboardFeatureResponseDto)
], GetDashboardBootMetaResponseDto);
//# sourceMappingURL=GetDashboardBootMetaResponse.dto.js.map