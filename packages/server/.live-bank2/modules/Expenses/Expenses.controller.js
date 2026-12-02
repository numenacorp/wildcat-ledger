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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExpensesController = void 0;
const common_1 = require("@nestjs/common");
const ExpensesApplication_service_1 = require("./ExpensesApplication.service");
const GetExpensesQuery_dto_1 = require("./dtos/GetExpensesQuery.dto");
const swagger_1 = require("@nestjs/swagger");
const Expense_dto_1 = require("./dtos/Expense.dto");
const PaginatedResults_dto_1 = require("../../common/dtos/PaginatedResults.dto");
const ExpenseResponse_dto_1 = require("./dtos/ExpenseResponse.dto");
const ApiCommonHeaders_1 = require("../../common/decorators/ApiCommonHeaders");
const BulkDelete_dto_1 = require("../../common/dtos/BulkDelete.dto");
const RequirePermission_decorator_1 = require("../Roles/RequirePermission.decorator");
const Permission_guard_1 = require("../Roles/Permission.guard");
const Authorization_guard_1 = require("../Roles/Authorization.guard");
const Roles_types_1 = require("../Roles/Roles.types");
const Expenses_types_1 = require("./Expenses.types");
let ExpensesController = class ExpensesController {
    constructor(expensesApplication) {
        this.expensesApplication = expensesApplication;
    }
    validateBulkDeleteExpenses(bulkDeleteDto) {
        return this.expensesApplication.validateBulkDeleteExpenses(bulkDeleteDto.ids);
    }
    bulkDeleteExpenses(bulkDeleteDto) {
        return this.expensesApplication.bulkDeleteExpenses(bulkDeleteDto.ids, {
            skipUndeletable: bulkDeleteDto.skipUndeletable ?? false,
        });
    }
    createExpense(expenseDTO) {
        return this.expensesApplication.createExpense(expenseDTO);
    }
    editExpense(expenseId, expenseDTO) {
        return this.expensesApplication.editExpense(expenseId, expenseDTO);
    }
    deleteExpense(expenseId) {
        return this.expensesApplication.deleteExpense(expenseId);
    }
    publishExpense(expenseId) {
        return this.expensesApplication.publishExpense(expenseId);
    }
    getExpenses(filterDTO) {
        return this.expensesApplication.getExpenses(filterDTO);
    }
    getExpense(expenseId) {
        return this.expensesApplication.getExpense(expenseId);
    }
};
exports.ExpensesController = ExpensesController;
__decorate([
    (0, common_1.Post)('validate-bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(Expenses_types_1.ExpenseAction.Delete, Roles_types_1.AbilitySubject.Expense),
    (0, swagger_1.ApiOperation)({
        summary: 'Validate which expenses can be deleted and return the results.',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Validation completed with counts and IDs of deletable and non-deletable expenses.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
        },
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", Promise)
], ExpensesController.prototype, "validateBulkDeleteExpenses", null);
__decorate([
    (0, common_1.Post)('bulk-delete'),
    (0, RequirePermission_decorator_1.RequirePermission)(Expenses_types_1.ExpenseAction.Delete, Roles_types_1.AbilitySubject.Expense),
    (0, swagger_1.ApiOperation)({ summary: 'Deletes multiple expenses.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Expenses deleted successfully',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [BulkDelete_dto_1.BulkDeleteDto]),
    __metadata("design:returntype", void 0)
], ExpensesController.prototype, "bulkDeleteExpenses", null);
__decorate([
    (0, common_1.Post)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Expenses_types_1.ExpenseAction.Create, Roles_types_1.AbilitySubject.Expense),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new expense transaction.' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Expense_dto_1.CreateExpenseDto]),
    __metadata("design:returntype", void 0)
], ExpensesController.prototype, "createExpense", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Expenses_types_1.ExpenseAction.Edit, Roles_types_1.AbilitySubject.Expense),
    (0, swagger_1.ApiOperation)({ summary: 'Edit the given expense transaction.' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Expense_dto_1.EditExpenseDto]),
    __metadata("design:returntype", void 0)
], ExpensesController.prototype, "editExpense", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Expenses_types_1.ExpenseAction.Delete, Roles_types_1.AbilitySubject.Expense),
    (0, swagger_1.ApiOperation)({ summary: 'Delete the given expense transaction.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ExpensesController.prototype, "deleteExpense", null);
__decorate([
    (0, common_1.Post)(':id/publish'),
    (0, RequirePermission_decorator_1.RequirePermission)(Expenses_types_1.ExpenseAction.Edit, Roles_types_1.AbilitySubject.Expense),
    (0, swagger_1.ApiOperation)({ summary: 'Publish the given expense transaction.' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ExpensesController.prototype, "publishExpense", null);
__decorate([
    (0, common_1.Get)(),
    (0, RequirePermission_decorator_1.RequirePermission)(Expenses_types_1.ExpenseAction.View, Roles_types_1.AbilitySubject.Expense),
    (0, swagger_1.ApiOperation)({ summary: 'Get the expense transactions.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The item list has been successfully retrieved.',
        schema: {
            allOf: [
                { $ref: (0, swagger_1.getSchemaPath)(PaginatedResults_dto_1.PaginatedResponseDto) },
                {
                    properties: {
                        data: {
                            type: 'array',
                            items: { $ref: (0, swagger_1.getSchemaPath)(ExpenseResponse_dto_1.ExpenseResponseDto) },
                        },
                    },
                },
            ],
        },
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetExpensesQuery_dto_1.GetExpensesQueryDto]),
    __metadata("design:returntype", void 0)
], ExpensesController.prototype, "getExpenses", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, RequirePermission_decorator_1.RequirePermission)(Expenses_types_1.ExpenseAction.View, Roles_types_1.AbilitySubject.Expense),
    (0, swagger_1.ApiOperation)({ summary: 'Get the expense transaction details.' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'The expense transaction have been successfully retrieved.',
        schema: {
            $ref: (0, swagger_1.getSchemaPath)(ExpenseResponse_dto_1.ExpenseResponseDto),
        },
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], ExpensesController.prototype, "getExpense", null);
exports.ExpensesController = ExpensesController = __decorate([
    (0, common_1.Controller)('expenses'),
    (0, swagger_1.ApiTags)('Expenses'),
    (0, swagger_1.ApiExtraModels)(PaginatedResults_dto_1.PaginatedResponseDto, ExpenseResponse_dto_1.ExpenseResponseDto, BulkDelete_dto_1.ValidateBulkDeleteResponseDto),
    (0, ApiCommonHeaders_1.ApiCommonHeaders)(),
    (0, common_1.UseGuards)(Authorization_guard_1.AuthorizationGuard, Permission_guard_1.PermissionGuard),
    __metadata("design:paramtypes", [ExpensesApplication_service_1.ExpensesApplication])
], ExpensesController);
//# sourceMappingURL=Expenses.controller.js.map