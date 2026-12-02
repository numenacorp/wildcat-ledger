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
exports.SettingItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class SettingItemDto {
}
exports.SettingItemDto = SettingItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The setting key',
        example: 'invoices_from_name',
    }),
    __metadata("design:type", String)
], SettingItemDto.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The setting value', example: 'My Company' }),
    __metadata("design:type", Object)
], SettingItemDto.prototype, "value", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The settings group', example: 'sale_invoices' }),
    __metadata("design:type", String)
], SettingItemDto.prototype, "group", void 0);
//# sourceMappingURL=SettingsResponse.dto.js.map