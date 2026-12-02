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
exports.EditBankRuleDto = exports.CreateBankRuleDto = exports.CommandBankRuleDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const Validators_1 = require("../../../common/decorators/Validators");
class BankRuleConditionDto {
    constructor() {
        this.comparator = 'contains';
    }
}
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsIn)(['description', 'amount', 'payee']),
    __metadata("design:type", String)
], BankRuleConditionDto.prototype, "field", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsIn)([
        'equals',
        'equal',
        'contains',
        'not_contain',
        'bigger',
        'bigger_or_equal',
        'smaller',
        'smaller_or_equal',
    ]),
    __metadata("design:type", String)
], BankRuleConditionDto.prototype, "comparator", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], BankRuleConditionDto.prototype, "value", void 0);
class CommandBankRuleDto {
    constructor() {
        this.conditionsType = 'and';
    }
}
exports.CommandBankRuleDto = CommandBankRuleDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The name of the bank rule',
        example: 'Monthly Salary',
    }),
    __metadata("design:type", String)
], CommandBankRuleDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, swagger_1.ApiProperty)({
        description: 'The order of the bank rule',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandBankRuleDto.prototype, "order", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, swagger_1.ApiProperty)({
        description: 'The account ID to apply the rule if',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandBankRuleDto.prototype, "applyIfAccountId", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsIn)(['deposit', 'withdrawal']),
    (0, swagger_1.ApiProperty)({
        description: 'The transaction type to apply the rule if',
        example: 'deposit',
    }),
    __metadata("design:type", String)
], CommandBankRuleDto.prototype, "applyIfTransactionType", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['and', 'or']),
    (0, swagger_1.ApiProperty)({
        description: 'The conditions type to apply the rule if',
        example: 'and',
    }),
    __metadata("design:type", String)
], CommandBankRuleDto.prototype, "conditionsType", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayMinSize)(1),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => BankRuleConditionDto),
    (0, swagger_1.ApiProperty)({
        description: 'The conditions to apply the rule if',
        example: [
            { field: 'description', comparator: 'contains', value: 'Salary' },
        ],
    }),
    __metadata("design:type", Array)
], CommandBankRuleDto.prototype, "conditions", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The category to assign the rule if',
        example: 'Income:Salary',
    }),
    __metadata("design:type", String)
], CommandBankRuleDto.prototype, "assignCategory", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The account ID to assign the rule if',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandBankRuleDto.prototype, "assignAccountId", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The payee to assign the rule if',
        example: 'Employer Inc.',
    }),
    __metadata("design:type", String)
], CommandBankRuleDto.prototype, "assignPayee", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, swagger_1.ApiProperty)({
        description: 'The memo to assign the rule if',
        example: 'Monthly Salary',
    }),
    __metadata("design:type", String)
], CommandBankRuleDto.prototype, "assignMemo", void 0);
class CreateBankRuleDto extends CommandBankRuleDto {
}
exports.CreateBankRuleDto = CreateBankRuleDto;
class EditBankRuleDto extends CommandBankRuleDto {
}
exports.EditBankRuleDto = EditBankRuleDto;
//# sourceMappingURL=BankRule.dto.js.map