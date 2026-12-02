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
exports.ExpenseResponseDto = exports.ExpenseCategoryResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const BranchResponse_dto_1 = require("../../Branches/dtos/BranchResponse.dto");
const AccountResponse_dto_1 = require("../../Accounts/dtos/AccountResponse.dto");
class ExpenseCategoryResponseDto {
}
exports.ExpenseCategoryResponseDto = ExpenseCategoryResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The unique identifier of the expense category',
    }),
    __metadata("design:type", Number)
], ExpenseCategoryResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 100,
        description: 'The amount of the expense category',
    }),
    __metadata("design:type", Number)
], ExpenseCategoryResponseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 50,
        description: 'The allocated cost amount of the expense category',
    }),
    __metadata("design:type", Number)
], ExpenseCategoryResponseDto.prototype, "allocatedCostAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The expense account ID associated with this category',
    }),
    __metadata("design:type", Number)
], ExpenseCategoryResponseDto.prototype, "expenseAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The project ID associated with this category',
        required: false,
    }),
    __metadata("design:type", Number)
], ExpenseCategoryResponseDto.prototype, "projectId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Office supplies for Q1',
        description: 'The description of the expense category',
    }),
    __metadata("design:type", String)
], ExpenseCategoryResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 50,
        description: 'The unallocated cost amount of the expense category',
    }),
    __metadata("design:type", Number)
], ExpenseCategoryResponseDto.prototype, "unallocatedCostAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: () => AccountResponse_dto_1.AccountResponseDto,
        description: 'The expense account associated with this category',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => AccountResponse_dto_1.AccountResponseDto),
    __metadata("design:type", AccountResponse_dto_1.AccountResponseDto)
], ExpenseCategoryResponseDto.prototype, "expenseAccount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '$100.00',
        description: 'The formatted amount of the expense category',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ExpenseCategoryResponseDto.prototype, "amountFormatted", void 0);
class ExpenseResponseDto {
}
exports.ExpenseResponseDto = ExpenseResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The unique identifier of the expense',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1000,
        description: 'The total amount of the expense',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "totalAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'USD',
        description: 'The currency code of the expense',
    }),
    __metadata("design:type", String)
], ExpenseResponseDto.prototype, "currencyCode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1.2,
        description: 'The exchange rate used for the expense',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "exchangeRate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'Office supplies and equipment',
        description: 'The description of the expense',
        required: false,
    }),
    __metadata("design:type", String)
], ExpenseResponseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The ID of the payment account used for this expense',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "paymentAccountId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'EXP-2024-001',
        description: 'The reference number of the expense',
    }),
    __metadata("design:type", String)
], ExpenseResponseDto.prototype, "referenceNo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2024-03-20',
        description: 'The date when the expense was published',
        required: false,
    }),
    __metadata("design:type", Date)
], ExpenseResponseDto.prototype, "publishedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The ID of the user who created the expense',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2024-03-20',
        description: 'The payment date of the expense',
    }),
    __metadata("design:type", Date)
], ExpenseResponseDto.prototype, "paymentDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The ID of the payee',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "payeeId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 800,
        description: 'The landed cost amount of the expense',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "landedCostAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 200,
        description: 'The allocated cost amount of the expense',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "allocatedCostAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 0,
        description: 'The invoiced amount of the expense',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "invoicedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1,
        description: 'The ID of the branch associated with the expense',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "branchId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2024-03-20T10:00:00Z',
        description: 'The creation date of the expense',
    }),
    __metadata("design:type", Date)
], ExpenseResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: true,
        description: 'Whether the expense is published',
    }),
    __metadata("design:type", Boolean)
], ExpenseResponseDto.prototype, "isPublished", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 200,
        description: 'The unallocated cost amount of the expense',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "unallocatedCostAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1200,
        description: 'The local amount of the expense (total amount * exchange rate)',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "localAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 960,
        description: 'The local landed cost amount of the expense',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "localLandedCostAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 240,
        description: 'The local allocated cost amount of the expense',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "localAllocatedCostAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 240,
        description: 'The local unallocated cost amount of the expense',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "localUnallocatedCostAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1000,
        description: 'The billable amount of the expense',
    }),
    __metadata("design:type", Number)
], ExpenseResponseDto.prototype, "billableAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '$1,000.00',
        description: 'The formatted total amount of the expense',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ExpenseResponseDto.prototype, "formattedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '$800.00',
        description: 'The formatted landed cost amount of the expense',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ExpenseResponseDto.prototype, "formattedLandedCostAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '$200.00',
        description: 'The formatted allocated cost amount of the expense',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ExpenseResponseDto.prototype, "formattedAllocatedCostAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2024-03-20',
        description: 'The formatted payment date of the expense',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ExpenseResponseDto.prototype, "formattedDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2024-03-20',
        description: 'The formatted creation date of the expense',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ExpenseResponseDto.prototype, "formattedCreatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: '2024-03-20',
        description: 'The formatted publication date of the expense',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ExpenseResponseDto.prototype, "formattedPublishedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: () => BranchResponse_dto_1.BranchResponseDto,
        description: 'The branch associated with the expense',
        required: false,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => BranchResponse_dto_1.BranchResponseDto),
    __metadata("design:type", BranchResponse_dto_1.BranchResponseDto)
], ExpenseResponseDto.prototype, "branch", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [ExpenseCategoryResponseDto],
        description: 'The categories associated with this expense',
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => ExpenseCategoryResponseDto),
    __metadata("design:type", Array)
], ExpenseResponseDto.prototype, "categories", void 0);
//# sourceMappingURL=ExpenseResponse.dto.js.map