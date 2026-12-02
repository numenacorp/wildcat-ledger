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
exports.PaymentReceivedHtmlContentResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class PaymentReceivedHtmlContentResponseDto {
}
exports.PaymentReceivedHtmlContentResponseDto = PaymentReceivedHtmlContentResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The HTML content of the payment received',
        example: '<html>...</html>',
    }),
    __metadata("design:type", String)
], PaymentReceivedHtmlContentResponseDto.prototype, "htmlContent", void 0);
//# sourceMappingURL=PaymentReceivedHtmlResponse.dto.js.map