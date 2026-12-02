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
exports.GenerateSaleInvoiceSharableLinkDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class GenerateSaleInvoiceSharableLinkDto {
}
exports.GenerateSaleInvoiceSharableLinkDto = GenerateSaleInvoiceSharableLinkDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(['public', 'private']),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Determines whether the link is accessible by anyone.',
        enum: ['public', 'private'],
        default: 'private',
    }),
    __metadata("design:type", String)
], GenerateSaleInvoiceSharableLinkDto.prototype, "publicity", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'The date the shared link expires at the end of the day.',
        example: '2026-11-07',
    }),
    __metadata("design:type", String)
], GenerateSaleInvoiceSharableLinkDto.prototype, "expiryTime", void 0);
//# sourceMappingURL=GenerateSaleInvoiceSharableLink.dto.js.map