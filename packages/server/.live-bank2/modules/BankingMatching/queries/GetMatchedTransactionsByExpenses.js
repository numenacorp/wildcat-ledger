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
exports.GetMatchedTransactionsByExpenses = void 0;
const common_1 = require("@nestjs/common");
const GetMatchedTransactionsByType_1 = require("./GetMatchedTransactionsByType");
const GetMatchedTransactionExpensesTransformer_1 = require("./GetMatchedTransactionExpensesTransformer");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const Expense_model_1 = require("../../Expenses/models/Expense.model");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
let GetMatchedTransactionsByExpenses = class GetMatchedTransactionsByExpenses extends GetMatchedTransactionsByType_1.GetMatchedTransactionsByType {
    constructor(transformer, expenseModel, tenantDb, tenantModelsInit) {
        super();
        this.transformer = transformer;
        this.expenseModel = expenseModel;
        this.tenantDb = tenantDb;
        this.tenantModelsInit = tenantModelsInit;
    }
    async getMatchedTransactions(filter) {
        const expenses = await this.expenseModel()
            .query()
            .onBuild((query) => {
            query.withGraphJoined('matchedBankTransaction');
            query.whereNull('matchedBankTransaction.id');
            query.modify('filterByPublished');
            if (filter.fromDate) {
                query.where('paymentDate', '>=', filter.fromDate);
            }
            if (filter.toDate) {
                query.where('paymentDate', '<=', filter.toDate);
            }
            if (filter.minAmount) {
                query.where('totalAmount', '>=', filter.minAmount);
            }
            if (filter.maxAmount) {
                query.where('totalAmount', '<=', filter.maxAmount);
            }
            query.orderBy('paymentDate', 'DESC');
        });
        return this.transformer.transform(expenses, new GetMatchedTransactionExpensesTransformer_1.GetMatchedTransactionExpensesTransformer());
    }
    async getMatchedTransaction(transactionId) {
        const expense = await this.expenseModel()
            .query()
            .findById(transactionId)
            .throwIfNotFound();
        return this.transformer.transform(expense, new GetMatchedTransactionExpensesTransformer_1.GetMatchedTransactionExpensesTransformer());
    }
};
exports.GetMatchedTransactionsByExpenses = GetMatchedTransactionsByExpenses;
exports.GetMatchedTransactionsByExpenses = GetMatchedTransactionsByExpenses = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(Expense_model_1.Expense.name)),
    __param(2, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __param(3, (0, common_1.Inject)('TENANT_MODELS_INIT')),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function, Function, Function])
], GetMatchedTransactionsByExpenses);
//# sourceMappingURL=GetMatchedTransactionsByExpenses.js.map