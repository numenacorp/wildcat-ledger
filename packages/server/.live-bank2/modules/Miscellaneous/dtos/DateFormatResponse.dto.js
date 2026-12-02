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
exports.DateFormatResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class DateFormatResponseDto {
}
exports.DateFormatResponseDto = DateFormatResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '03/09/2026 [MM/DD/YYYY]' }),
    __metadata("design:type", String)
], DateFormatResponseDto.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'MM/DD/YYYY' }),
    __metadata("design:type", String)
], DateFormatResponseDto.prototype, "key", void 0);
//# sourceMappingURL=DateFormatResponse.dto.js.map