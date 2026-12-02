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
exports.CustomerOpeningBalanceEditDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const Validators_1 = require("../../../common/decorators/Validators");
class CustomerOpeningBalanceEditDto {
}
exports.CustomerOpeningBalanceEditDto = CustomerOpeningBalanceEditDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        required: true,
        description: 'Opening balance',
        example: 5000.0,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    __metadata("design:type", Number)
], CustomerOpeningBalanceEditDto.prototype, "openingBalance", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Opening balance date',
        example: '2024-01-01',
    }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CustomerOpeningBalanceEditDto.prototype, "openingBalanceAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Opening balance exchange rate',
        example: 1.0,
    }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, Validators_1.ToNumber)(),
    __metadata("design:type", Number)
], CustomerOpeningBalanceEditDto.prototype, "openingBalanceExchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        required: false,
        description: 'Opening balance branch ID',
        example: 101,
    }),
    (0, Validators_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, Validators_1.ToNumber)(),
    __metadata("design:type", Number)
], CustomerOpeningBalanceEditDto.prototype, "openingBalanceBranchId", void 0);
//# sourceMappingURL=CustomerOpeningBalanceEdit.dto.js.map