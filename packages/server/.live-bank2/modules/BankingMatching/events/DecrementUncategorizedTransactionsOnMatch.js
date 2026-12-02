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
exports.DecrementUncategorizedTransactionOnMatchingSubscriber = void 0;
const promise_pool_1 = require("@supercharge/promise-pool");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const Account_model_1 = require("../../Accounts/models/Account.model");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
const events_1 = require("../../../common/events/events");
let DecrementUncategorizedTransactionOnMatchingSubscriber = class DecrementUncategorizedTransactionOnMatchingSubscriber {
    constructor(accountModel, uncategorizedBankTransactionModel) {
        this.accountModel = accountModel;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    async decrementUnCategorizedTransactionsOnMatching({ uncategorizedTransactionIds, trx, }) {
        const uncategorizedTransactions = await this.uncategorizedBankTransactionModel()
            .query()
            .whereIn('id', uncategorizedTransactionIds);
        const decrementResult = await promise_pool_1.default.withConcurrency(1)
            .for(uncategorizedTransactions)
            .process(async (transaction) => {
            await this.accountModel()
                .query(trx)
                .findById(transaction.accountId)
                .decrement('uncategorizedTransactions', 1);
        });
        if (decrementResult.errors?.length > 0) {
            throw decrementResult.errors[0].raw;
        }
    }
    async incrementUnCategorizedTransactionsOnUnmatching({ uncategorizedTransactionId, trx, }) {
        const transaction = await this.uncategorizedBankTransactionModel()
            .query()
            .findById(uncategorizedTransactionId);
        await this.accountModel()
            .query(trx)
            .findById(transaction.accountId)
            .increment('uncategorizedTransactions', 1);
    }
};
exports.DecrementUncategorizedTransactionOnMatchingSubscriber = DecrementUncategorizedTransactionOnMatchingSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankMatch.onMatched),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DecrementUncategorizedTransactionOnMatchingSubscriber.prototype, "decrementUnCategorizedTransactionsOnMatching", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankMatch.onUnmatched),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DecrementUncategorizedTransactionOnMatchingSubscriber.prototype, "incrementUnCategorizedTransactionsOnUnmatching", null);
exports.DecrementUncategorizedTransactionOnMatchingSubscriber = DecrementUncategorizedTransactionOnMatchingSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(1, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [Function, Function])
], DecrementUncategorizedTransactionOnMatchingSubscriber);
//# sourceMappingURL=DecrementUncategorizedTransactionsOnMatch.js.map