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
exports.GetMatchedTransactionsByCashflow = void 0;
const GetMatchedTransactionsByType_1 = require("./GetMatchedTransactionsByType");
const GetMatchedTransactionCashflowTransformer_1 = require("./GetMatchedTransactionCashflowTransformer");
const BankTransaction_1 = require("../../BankingTransactions/models/BankTransaction");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const common_1 = require("@nestjs/common");
let GetMatchedTransactionsByCashflow = class GetMatchedTransactionsByCashflow extends GetMatchedTransactionsByType_1.GetMatchedTransactionsByType {
    constructor(transformer, bankTransactionModel) {
        super();
        this.transformer = transformer;
        this.bankTransactionModel = bankTransactionModel;
    }
    async getMatchedTransactions(filter) {
        const transactions = await this.bankTransactionModel()
            .query()
            .onBuild((q) => {
            q.withGraphJoined('matchedBankTransaction');
            q.whereNull('matchedBankTransaction.id');
            q.modify('notCategorized');
            q.modify('published');
            if (filter.fromDate) {
                q.where('date', '>=', filter.fromDate);
            }
            if (filter.toDate) {
                q.where('date', '<=', filter.toDate);
            }
            q.orderBy('date', 'DESC');
        });
        return this.transformer.transform(transactions, new GetMatchedTransactionCashflowTransformer_1.GetMatchedTransactionCashflowTransformer());
    }
    async getMatchedTransaction(transactionId) {
        const transactions = await this.bankTransactionModel()
            .query()
            .findById(transactionId)
            .withGraphJoined('matchedBankTransaction')
            .whereNull('matchedBankTransaction.id')
            .modify('notCategorized')
            .modify('published')
            .throwIfNotFound();
        return this.transformer.transform(transactions, new GetMatchedTransactionCashflowTransformer_1.GetMatchedTransactionCashflowTransformer());
    }
};
exports.GetMatchedTransactionsByCashflow = GetMatchedTransactionsByCashflow;
exports.GetMatchedTransactionsByCashflow = GetMatchedTransactionsByCashflow = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(BankTransaction_1.BankTransaction.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function])
], GetMatchedTransactionsByCashflow);
//# sourceMappingURL=GetMatchedTransactionsByCashflow.js.map