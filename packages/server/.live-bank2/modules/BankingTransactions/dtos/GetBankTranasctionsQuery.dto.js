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
exports.GetBankTransactionsQueryDto = void 0;
const class_validator_1 = require("class-validator");
const NumberFormatQuery_dto_1 = require("./NumberFormatQuery.dto");
const class_transformer_1 = require("class-transformer");
const swagger_1 = require("@nestjs/swagger");
class GetBankTransactionsQueryDto {
}
exports.GetBankTransactionsQueryDto = GetBankTransactionsQueryDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'Page number for pagination',
        required: false,
        type: Number,
        example: 1,
    }),
    __metadata("design:type", Number)
], GetBankTransactionsQueryDto.prototype, "page", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'Number of items per page',
        required: false,
        type: Number,
        example: 10,
    }),
    __metadata("design:type", Number)
], GetBankTransactionsQueryDto.prototype, "pageSize", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, swagger_1.ApiProperty)({
        description: 'Bank account ID',
        required: true,
        type: Number,
        example: 1,
    }),
    __metadata("design:type", Number)
], GetBankTransactionsQueryDto.prototype, "accountId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", NumberFormatQuery_dto_1.NumberFormatQueryDto)
], GetBankTransactionsQueryDto.prototype, "numberFormat", void 0);
//# sourceMappingURL=GetBankTranasctionsQuery.dto.js.map