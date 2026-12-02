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
exports.ContactAutoCompleteItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class ContactAutoCompleteItemDto {
}
exports.ContactAutoCompleteItemDto = ContactAutoCompleteItemDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Contact id.',
        example: 12,
    }),
    __metadata("design:type", Number)
], ContactAutoCompleteItemDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display name of the contact (customer or vendor).',
        example: 'Acme Inc.',
    }),
    __metadata("design:type", String)
], ContactAutoCompleteItemDto.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Contact service type.',
        enum: ['customer', 'vendor'],
        example: 'vendor',
    }),
    __metadata("design:type", String)
], ContactAutoCompleteItemDto.prototype, "contactService", void 0);
//# sourceMappingURL=ContactAutoCompleteItem.dto.js.map