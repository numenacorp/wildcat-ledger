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
exports.PlaidWebhookDto = exports.PlaidItemDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class PlaidItemDto {
}
exports.PlaidItemDto = PlaidItemDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ example: '123', description: 'The public token' }),
    __metadata("design:type", String)
], PlaidItemDto.prototype, "publicToken", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ example: '123', description: 'The institution ID' }),
    __metadata("design:type", String)
], PlaidItemDto.prototype, "institutionId", void 0);
class PlaidWebhookDto {
}
exports.PlaidWebhookDto = PlaidWebhookDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ example: '123', description: 'The Plaid item ID' }),
    __metadata("design:type", String)
], PlaidWebhookDto.prototype, "itemId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ example: '123', description: 'The Plaid webhook type' }),
    __metadata("design:type", String)
], PlaidWebhookDto.prototype, "webhookType", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ example: '123', description: 'The Plaid webhook code' }),
    __metadata("design:type", String)
], PlaidWebhookDto.prototype, "webhookCode", void 0);
//# sourceMappingURL=PlaidItem.dto.js.map