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
exports.DeleteExpense = void 0;
const common_1 = require("@nestjs/common");
const CommandExpenseValidator_service_1 = require("./CommandExpenseValidator.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const Expense_model_1 = require("../models/Expense.model");
const ExpenseCategory_model_1 = require("../models/ExpenseCategory.model");
const events_1 = require("../../../common/events/events");
let DeleteExpense = class DeleteExpense {
    constructor(eventEmitter, uow, validator, expenseModel, expenseCategoryModel) {
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.validator = validator;
        this.expenseModel = expenseModel;
        this.expenseCategoryModel = expenseCategoryModel;
    }
    async deleteExpense(expenseId, trx) {
        return this.uow.withTransaction(async (trx) => {
            const oldExpense = await this.validate(expenseId, trx);
            await this.eventEmitter.emitAsync(events_1.events.expenses.onDeleting, {
                trx,
                oldExpense,
            });
            await this.expenseCategoryModel()
                .query(trx)
                .where('expenseId', expenseId)
                .delete();
            await this.expenseModel().query(trx).findById(expenseId).delete();
            await this.eventEmitter.emitAsync(events_1.events.expenses.onDeleted, {
                expenseId,
                oldExpense,
                trx,
            });
        }, trx);
    }
    async validate(expenseId, trx) {
        const oldExpense = await this.expenseModel()
            .query(trx)
            .findById(expenseId)
            .forUpdate()
            .withGraphFetched('categories')
            .throwIfNotFound();
        await this.validator.validateNoAssociatedLandedCost(expenseId, trx);
        return oldExpense;
    }
};
exports.DeleteExpense = DeleteExpense;
exports.DeleteExpense = DeleteExpense = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Expense_model_1.Expense.name)),
    __param(4, (0, common_1.Inject)(ExpenseCategory_model_1.ExpenseCategory.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        CommandExpenseValidator_service_1.CommandExpenseValidator, Function, Function])
], DeleteExpense);
//# sourceMappingURL=DeleteExpense.service.js.map