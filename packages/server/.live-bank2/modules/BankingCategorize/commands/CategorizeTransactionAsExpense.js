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
exports.CategorizeTransactionAsExpense = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const BankTransaction_1 = require("../../BankingTransactions/models/BankTransaction");
const CreateExpense_service_1 = require("../../Expenses/commands/CreateExpense.service");
const common_1 = require("@nestjs/common");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const common_2 = require("@nestjs/common");
const events_1 = require("../../../common/events/events");
let CategorizeTransactionAsExpense = class CategorizeTransactionAsExpense {
    constructor(uow, eventPublisher, createExpenseService, bankTransactionModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.createExpenseService = createExpenseService;
        this.bankTransactionModel = bankTransactionModel;
    }
    async categorize(cashflowTransactionId, _transactionDTO) {
        const _transaction = await this.bankTransactionModel()
            .query()
            .findById(cashflowTransactionId)
            .throwIfNotFound();
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.cashflow.onTransactionCategorizingAsExpense, {
                trx,
            });
            const expenseTransaction = await this.createExpenseService.newExpense({});
            const cashflowTransaction = await this.bankTransactionModel()
                .query(trx)
                .patchAndFetchById(cashflowTransactionId, {
                categorizeRefType: 'Expense',
                categorizeRefId: expenseTransaction.id,
                uncategorized: true,
            });
            await this.eventPublisher.emitAsync(events_1.events.cashflow.onTransactionCategorizedAsExpense, {
                cashflowTransaction,
                trx,
            });
        });
    }
};
exports.CategorizeTransactionAsExpense = CategorizeTransactionAsExpense;
exports.CategorizeTransactionAsExpense = CategorizeTransactionAsExpense = __decorate([
    (0, common_2.Injectable)(),
    __param(3, (0, common_1.Inject)(BankTransaction_1.BankTransaction.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        CreateExpense_service_1.CreateExpense, Function])
], CategorizeTransactionAsExpense);
//# sourceMappingURL=CategorizeTransactionAsExpense.js.map