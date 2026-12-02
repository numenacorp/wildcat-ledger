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
exports.BankRuleResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const types_1 = require("../types");
class BankRuleConditionResponseDto {
}
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the bank rule condition',
        example: 1,
    }),
    __metadata("design:type", Number)
], BankRuleConditionResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The field to check in the condition',
        example: 'description',
        enum: ['description', 'amount'],
    }),
    __metadata("design:type", String)
], BankRuleConditionResponseDto.prototype, "field", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The comparison operator to use',
        example: 'contains',
        enum: [
            'equals',
            'equal',
            'contains',
            'not_contain',
            'bigger',
            'bigger_or_equal',
            'smaller',
            'smaller_or_equal',
        ],
    }),
    __metadata("design:type", String)
], BankRuleConditionResponseDto.prototype, "comparator", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The value to compare against',
        example: 'Salary',
    }),
    __metadata("design:type", String)
], BankRuleConditionResponseDto.prototype, "value", void 0);
class BankRuleResponseDto {
}
exports.BankRuleResponseDto = BankRuleResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The unique identifier of the bank rule',
        example: 1,
    }),
    __metadata("design:type", Number)
], BankRuleResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The name of the bank rule',
        example: 'Monthly Salary',
    }),
    __metadata("design:type", String)
], BankRuleResponseDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The order in which the rule should be applied',
        example: 1,
    }),
    __metadata("design:type", Number)
], BankRuleResponseDto.prototype, "order", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The account ID to apply the rule if',
        example: 1,
    }),
    __metadata("design:type", Number)
], BankRuleResponseDto.prototype, "applyIfAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The transaction type to apply the rule if',
        example: 'deposit',
        enum: ['deposit', 'withdrawal'],
    }),
    __metadata("design:type", String)
], BankRuleResponseDto.prototype, "applyIfTransactionType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The conditions type to apply the rule if',
        example: 'and',
        enum: ['and', 'or'],
    }),
    __metadata("design:type", String)
], BankRuleResponseDto.prototype, "conditionsType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The conditions to apply the rule if',
        type: [BankRuleConditionResponseDto],
        example: [
            {
                id: 1,
                field: 'description',
                comparator: 'contains',
                value: 'Salary',
            },
        ],
    }),
    (0, class_transformer_1.Type)(() => BankRuleConditionResponseDto),
    __metadata("design:type", Array)
], BankRuleResponseDto.prototype, "conditions", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The category to assign the rule if',
        example: 'InterestIncome',
        enum: [
            'InterestIncome',
            'OtherIncome',
            'Deposit',
            'Expense',
            'OwnerDrawings',
        ],
    }),
    __metadata("design:type", String)
], BankRuleResponseDto.prototype, "assignCategory", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The account ID to assign the rule if',
        example: 1,
    }),
    __metadata("design:type", Number)
], BankRuleResponseDto.prototype, "assignAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The payee to assign the rule if',
        example: 'Employer Inc.',
        required: false,
    }),
    __metadata("design:type", String)
], BankRuleResponseDto.prototype, "assignPayee", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The memo to assign the rule if',
        example: 'Monthly Salary',
        required: false,
    }),
    __metadata("design:type", String)
], BankRuleResponseDto.prototype, "assignMemo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The creation timestamp of the bank rule',
        example: '2024-03-20T10:00:00Z',
    }),
    __metadata("design:type", String)
], BankRuleResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The last update timestamp of the bank rule',
        example: '2024-03-20T10:00:00Z',
    }),
    __metadata("design:type", String)
], BankRuleResponseDto.prototype, "updatedAt", void 0);
//# sourceMappingURL=BankRuleResponse.dto.js.map