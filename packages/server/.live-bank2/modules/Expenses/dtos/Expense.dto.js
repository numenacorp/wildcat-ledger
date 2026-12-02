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
exports.EditExpenseDto = exports.CreateExpenseDto = exports.CommandExpenseDto = exports.ExpenseCategoryDto = void 0;
const Validators_1 = require("../../../common/decorators/Validators");
const parse_boolean_1 = require("../../../utils/parse-boolean");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class AttachmentDto {
}
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AttachmentDto.prototype, "key", void 0);
class ExpenseCategoryDto {
}
exports.ExpenseCategoryDto = ExpenseCategoryDto;
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({ example: 1, description: 'The index of the expense category' }),
    __metadata("design:type", Number)
], ExpenseCategoryDto.prototype, "index", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The expense account id of the expense category',
    }),
    __metadata("design:type", Number)
], ExpenseCategoryDto.prototype, "expenseAccountId", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        example: 100,
        description: 'The amount of the expense category',
    }),
    __metadata("design:type", Number)
], ExpenseCategoryDto.prototype, "amount", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        example: 'This is a description',
        description: 'The description of the expense category',
    }),
    __metadata("design:type", String)
], ExpenseCategoryDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        example: true,
        description: 'The landed cost of the expense category',
    }),
    __metadata("design:type", Boolean)
], ExpenseCategoryDto.prototype, "landedCost", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The project id of the expense category',
    }),
    __metadata("design:type", Number)
], ExpenseCategoryDto.prototype, "projectId", void 0);
class CommandExpenseDto {
}
exports.CommandExpenseDto = CommandExpenseDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The reference number of the expense',
        example: 'INV-123456',
    }),
    __metadata("design:type", String)
], CommandExpenseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, swagger_1.ApiProperty)({
        description: 'The payment date of the expense',
        example: '2021-01-01',
    }),
    __metadata("design:type", Date)
], CommandExpenseDto.prototype, "paymentDate", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({
        description: 'The payment account id of the expense',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandExpenseDto.prototype, "paymentAccountId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The description of the expense',
        example: 'This is a description',
    }),
    __metadata("design:type", String)
], CommandExpenseDto.prototype, "description", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({ description: 'The exchange rate of the expense', example: 1 }),
    __metadata("design:type", Number)
], CommandExpenseDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(3),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsISO4217CurrencyCode)(),
    (0, swagger_1.ApiProperty)({
        description: 'The currency code of the expense',
        example: 'USD',
    }),
    __metadata("design:type", String)
], CommandExpenseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    (0, class_transformer_1.Transform)(({ value }) => (0, parse_boolean_1.parseBoolean)(value, false)),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The publish status of the expense',
        example: true,
    }),
    __metadata("design:type", Boolean)
], CommandExpenseDto.prototype, "publish", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, swagger_1.ApiProperty)({
        description: 'The payee id of the expense',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandExpenseDto.prototype, "payeeId", void 0);
__decorate([
    (0, Validators_1.ToNumber)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The branch id of the expense',
        example: 1,
    }),
    __metadata("design:type", Number)
], CommandExpenseDto.prototype, "branchId", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => ExpenseCategoryDto),
    (0, swagger_1.ApiProperty)({
        description: 'The categories of the expense',
        example: [
            {
                index: 1,
                expenseAccountId: 1,
                amount: 100,
                description: 'This is a description',
                landedCost: true,
                projectId: 1,
            },
        ],
    }),
    __metadata("design:type", Array)
], CommandExpenseDto.prototype, "categories", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => AttachmentDto),
    (0, class_validator_1.IsOptional)(),
    (0, swagger_1.ApiProperty)({
        description: 'The attachments of the expense',
        example: [
            {
                key: '123456',
            },
        ],
    }),
    __metadata("design:type", Array)
], CommandExpenseDto.prototype, "attachments", void 0);
class CreateExpenseDto extends CommandExpenseDto {
}
exports.CreateExpenseDto = CreateExpenseDto;
class EditExpenseDto extends CommandExpenseDto {
}
exports.EditExpenseDto = EditExpenseDto;
//# sourceMappingURL=Expense.dto.js.map