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
exports.CreateExpense = void 0;
const common_1 = require("@nestjs/common");
const CommandExpenseValidator_service_1 = require("./CommandExpenseValidator.service");
const CommandExpenseDTO_transformer_1 = require("./CommandExpenseDTO.transformer");
const Account_model_1 = require("../../Accounts/models/Account.model");
const Expense_model_1 = require("../models/Expense.model");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let CreateExpense = class CreateExpense {
    constructor(eventEmitter, uow, validator, transformDTO, accountModel, expenseModel) {
        this.eventEmitter = eventEmitter;
        this.uow = uow;
        this.validator = validator;
        this.transformDTO = transformDTO;
        this.accountModel = accountModel;
        this.expenseModel = expenseModel;
        this.authorize = async (expenseDTO) => {
            const paymentAccount = await this.accountModel()
                .query()
                .findById(expenseDTO.paymentAccountId)
                .throwIfNotFound();
            const DTOExpenseAccountsIds = expenseDTO.categories.map((category) => category.expenseAccountId);
            const expenseAccounts = await this.accountModel()
                .query()
                .whereIn('id', DTOExpenseAccountsIds);
            this.validator.validateExpensesAccountsExistance(expenseAccounts, DTOExpenseAccountsIds);
            this.validator.validatePaymentAccountType(paymentAccount);
            this.validator.validateExpensesAccountsType(expenseAccounts);
            this.validator.validateCategoriesNotEqualZero(expenseDTO);
        };
        this.newExpense = async (expenseDTO, trx) => {
            await this.authorize(expenseDTO);
            const expenseObj = await this.transformDTO.expenseCreateDTO(expenseDTO);
            return this.uow.withTransaction(async (trx) => {
                await this.eventEmitter.emitAsync(events_1.events.expenses.onCreating, {
                    trx,
                    expenseDTO,
                });
                const expense = await this.expenseModel()
                    .query(trx)
                    .upsertGraph(expenseObj);
                await this.eventEmitter.emitAsync(events_1.events.expenses.onCreated, {
                    expenseId: expense.id,
                    expenseDTO,
                    expense,
                    trx,
                });
                return expense;
            }, trx);
        };
    }
};
exports.CreateExpense = CreateExpense;
exports.CreateExpense = CreateExpense = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(5, (0, common_1.Inject)(Expense_model_1.Expense.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        CommandExpenseValidator_service_1.CommandExpenseValidator,
        CommandExpenseDTO_transformer_1.ExpenseDTOTransformer, Function, Function])
], CreateExpense);
//# sourceMappingURL=CreateExpense.service.js.map