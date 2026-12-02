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
exports.ContactBalanceSummaryQueryDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const NumberFormatQuery_dto_1 = require("../../../BankingTransactions/dtos/NumberFormatQuery.dto");
const parse_boolean_1 = require("../../../../utils/parse-boolean");
const swagger_1 = require("@nestjs/swagger");
class ContactBalanceSummaryQueryDto {
}
exports.ContactBalanceSummaryQueryDto = ContactBalanceSummaryQueryDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'The date as of which the balance summary is calculated',
        example: '2024-01-01',
        type: String,
    }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Date)
], ContactBalanceSummaryQueryDto.prototype, "asDate", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => NumberFormatQuery_dto_1.NumberFormatQueryDto),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], ContactBalanceSummaryQueryDto.prototype, "numberFormat", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to show the percentage column in the summary',
        example: false,
        type: Boolean,
        default: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], ContactBalanceSummaryQueryDto.prototype, "percentageColumn", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to exclude contacts with no transactions',
        example: false,
        type: Boolean,
        default: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], ContactBalanceSummaryQueryDto.prototype, "noneTransactions", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Whether to exclude contacts with zero balance',
        example: false,
        type: Boolean,
        default: false,
    }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], ContactBalanceSummaryQueryDto.prototype, "noneZero", void 0);
//# sourceMappingURL=ContactBalanceSummaryQuery.dto.js.map