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
exports.ExpenseGLEntriesService = void 0;
const ExpenseGL_1 = require("./ExpenseGL");
const common_1 = require("@nestjs/common");
const Expense_model_1 = require("../models/Expense.model");
let ExpenseGLEntriesService = class ExpenseGLEntriesService {
    constructor(expense) {
        this.expense = expense;
        this.getExpenseLedgerById = async (expenseId, trx) => {
            const expense = await this.expense()
                .query(trx)
                .findById(expenseId)
                .withGraphFetched('categories')
                .withGraphFetched('paymentAccount')
                .throwIfNotFound();
            return this.getExpenseLedger(expense);
        };
        this.getExpenseLedger = (expense) => {
            const expenseGL = new ExpenseGL_1.ExpenseGL(expense);
            return expenseGL.getExpenseLedger();
        };
    }
};
exports.ExpenseGLEntriesService = ExpenseGLEntriesService;
exports.ExpenseGLEntriesService = ExpenseGLEntriesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Expense_model_1.Expense.name)),
    __metadata("design:paramtypes", [Function])
], ExpenseGLEntriesService);
//# sourceMappingURL=ExpenseGLEntries.service.js.map