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
exports.ExpensesApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateExpense_service_1 = require("./commands/CreateExpense.service");
const EditExpense_service_1 = require("./commands/EditExpense.service");
const DeleteExpense_service_1 = require("./commands/DeleteExpense.service");
const PublishExpense_service_1 = require("./commands/PublishExpense.service");
const GetExpense_service_1 = require("./queries/GetExpense.service");
const GetExpenses_service_1 = require("./queries/GetExpenses.service");
const BulkDeleteExpenses_service_1 = require("./BulkDeleteExpenses.service");
const ValidateBulkDeleteExpenses_service_1 = require("./ValidateBulkDeleteExpenses.service");
let ExpensesApplication = class ExpensesApplication {
    constructor(createExpenseService, editExpenseService, deleteExpenseService, publishExpenseService, getExpenseService, getExpensesService, bulkDeleteExpensesService, validateBulkDeleteExpensesService) {
        this.createExpenseService = createExpenseService;
        this.editExpenseService = editExpenseService;
        this.deleteExpenseService = deleteExpenseService;
        this.publishExpenseService = publishExpenseService;
        this.getExpenseService = getExpenseService;
        this.getExpensesService = getExpensesService;
        this.bulkDeleteExpensesService = bulkDeleteExpensesService;
        this.validateBulkDeleteExpensesService = validateBulkDeleteExpensesService;
    }
    createExpense(expenseDTO) {
        return this.createExpenseService.newExpense(expenseDTO);
    }
    editExpense(expenseId, expenseDTO) {
        return this.editExpenseService.editExpense(expenseId, expenseDTO);
    }
    deleteExpense(expenseId) {
        return this.deleteExpenseService.deleteExpense(expenseId);
    }
    bulkDeleteExpenses(expenseIds, options) {
        return this.bulkDeleteExpensesService.bulkDeleteExpenses(expenseIds, options);
    }
    validateBulkDeleteExpenses(expenseIds) {
        return this.validateBulkDeleteExpensesService.validateBulkDeleteExpenses(expenseIds);
    }
    publishExpense(expenseId) {
        return this.publishExpenseService.publishExpense(expenseId);
    }
    getExpense(expenseId) {
        return this.getExpenseService.getExpense(expenseId);
    }
    getExpenses(filterDTO) {
        return this.getExpensesService.getExpensesList(filterDTO);
    }
};
exports.ExpensesApplication = ExpensesApplication;
exports.ExpensesApplication = ExpensesApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateExpense_service_1.CreateExpense,
        EditExpense_service_1.EditExpense,
        DeleteExpense_service_1.DeleteExpense,
        PublishExpense_service_1.PublishExpense,
        GetExpense_service_1.GetExpenseService,
        GetExpenses_service_1.GetExpensesService,
        BulkDeleteExpenses_service_1.BulkDeleteExpensesService,
        ValidateBulkDeleteExpenses_service_1.ValidateBulkDeleteExpensesService])
], ExpensesApplication);
//# sourceMappingURL=ExpensesApplication.service.js.map