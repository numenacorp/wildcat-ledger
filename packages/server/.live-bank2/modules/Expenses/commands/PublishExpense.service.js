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
exports.PublishExpense = void 0;
const common_1 = require("@nestjs/common");
const CommandExpenseValidator_service_1 = require("./CommandExpenseValidator.service");
const Expense_model_1 = require("../models/Expense.model");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
const event_emitter_1 = require("@nestjs/event-emitter");
let PublishExpense = class PublishExpense {
    constructor(eventPublisher, validator, uow, expenseModel) {
        this.eventPublisher = eventPublisher;
        this.validator = validator;
        this.uow = uow;
        this.expenseModel = expenseModel;
    }
    async publishExpense(expenseId) {
        return this.uow.withTransaction(async (trx) => {
            const oldExpense = await this.validate(expenseId, trx);
            await this.eventPublisher.emitAsync(events_1.events.expenses.onPublishing, {
                trx,
                oldExpense,
            });
            await this.expenseModel()
                .query(trx)
                .findById(expenseId)
                .modify('publish');
            const expense = await this.expenseModel()
                .query(trx)
                .findById(expenseId)
                .withGraphFetched('categories');
            await this.eventPublisher.emitAsync(events_1.events.expenses.onPublished, {
                expenseId,
                oldExpense,
                expense,
                trx,
            });
        });
    }
    async validate(expenseId, trx) {
        const oldExpense = await this.expenseModel()
            .query(trx)
            .findById(expenseId)
            .forUpdate()
            .throwIfNotFound();
        this.validator.validateExpenseIsNotPublished(oldExpense);
        return oldExpense;
    }
};
exports.PublishExpense = PublishExpense;
exports.PublishExpense = PublishExpense = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Expense_model_1.Expense.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        CommandExpenseValidator_service_1.CommandExpenseValidator,
        UnitOfWork_service_1.UnitOfWork, Function])
], PublishExpense);
//# sourceMappingURL=PublishExpense.service.js.map