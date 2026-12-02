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
exports.OrgBaseCurrencyMutateAbilitiesResponseDto = exports.OrgBaseCurrencyMutateLockDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
class OrgBaseCurrencyMutateLockDto {
}
exports.OrgBaseCurrencyMutateLockDto = OrgBaseCurrencyMutateLockDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The model name that prevents base currency mutation',
        example: 'SaleInvoice',
    }),
    __metadata("design:type", String)
], OrgBaseCurrencyMutateLockDto.prototype, "modelName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The plural display name of the model',
        example: 'Sale Invoices',
        required: false,
    }),
    __metadata("design:type", String)
], OrgBaseCurrencyMutateLockDto.prototype, "pluralName", void 0);
class OrgBaseCurrencyMutateAbilitiesResponseDto {
}
exports.OrgBaseCurrencyMutateAbilitiesResponseDto = OrgBaseCurrencyMutateAbilitiesResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'List of models preventing base currency mutation',
        type: [OrgBaseCurrencyMutateLockDto],
    }),
    (0, class_transformer_1.Type)(() => OrgBaseCurrencyMutateLockDto),
    __metadata("design:type", Array)
], OrgBaseCurrencyMutateAbilitiesResponseDto.prototype, "abilities", void 0);
//# sourceMappingURL=OrgBaseCurrencyMutateAbilitiesResponse.dto.js.map