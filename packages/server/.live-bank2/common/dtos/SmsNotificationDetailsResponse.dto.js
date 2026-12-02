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
exports.SmsNotificationDetailsResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class SmsNotificationDetailsResponseDto {
}
exports.SmsNotificationDetailsResponseDto = SmsNotificationDetailsResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The display name of the customer.',
        example: 'Acme Corp',
    }),
    __metadata("design:type", String)
], SmsNotificationDetailsResponseDto.prototype, "customerName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The personal phone number of the customer.',
        example: '+1 555 123 4567',
    }),
    __metadata("design:type", String)
], SmsNotificationDetailsResponseDto.prototype, "customerPhoneNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The formatted SMS message.',
        example: 'Your receipt #R-00001 has been received.',
    }),
    __metadata("design:type", String)
], SmsNotificationDetailsResponseDto.prototype, "smsMessage", void 0);
//# sourceMappingURL=SmsNotificationDetailsResponse.dto.js.map