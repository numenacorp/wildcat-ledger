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
exports.TransactionsByContactQueryDto = void 0;
const class_validator_1 = require("class-validator");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const class_transformer_1 = require("class-transformer");
const parse_boolean_1 = require("../../../../utils/parse-boolean");
const swagger_1 = require("@nestjs/swagger");
class TransactionsByContactQueryDto {
}
exports.TransactionsByContactQueryDto = TransactionsByContactQueryDto;
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Start date for the transactions by contact query',
        example: '2024-01-01',
    }),
    __metadata("design:type", Object)
], TransactionsByContactQueryDto.prototype, "fromDate", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'End date for the transactions by contact query',
        example: '2024-12-31',
    }),
    __metadata("design:type", Object)
], TransactionsByContactQueryDto.prototype, "toDate", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], TransactionsByContactQueryDto.prototype, "numberFormat", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to exclude transactions',
        example: false,
        default: false,
    }),
    __metadata("design:type", Boolean)
], TransactionsByContactQueryDto.prototype, "noneTransactions", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to exclude zero values',
        example: false,
        default: false,
    }),
    __metadata("design:type", Boolean)
], TransactionsByContactQueryDto.prototype, "noneZero", void 0);
//# sourceMappingURL=TransactionsByContactQuery.dto.js.map