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
exports.CreateStripeAccountLinkResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const StripeAccountLinkResponse_dto_1 = require("./StripeAccountLinkResponse.dto");
class CreateStripeAccountLinkResponseDto {
}
exports.CreateStripeAccountLinkResponseDto = CreateStripeAccountLinkResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: StripeAccountLinkResponse_dto_1.StripeAccountLinkResponseDto,
        description: 'Stripe AccountLink object for onboarding',
    }),
    __metadata("design:type", StripeAccountLinkResponse_dto_1.StripeAccountLinkResponseDto)
], CreateStripeAccountLinkResponseDto.prototype, "clientSecret", void 0);
//# sourceMappingURL=CreateStripeAccountLinkResponse.dto.js.map