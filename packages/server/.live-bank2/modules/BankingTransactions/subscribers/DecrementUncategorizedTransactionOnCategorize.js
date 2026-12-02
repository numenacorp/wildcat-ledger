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
exports.DecrementUncategorizedTransactionOnCategorizeSubscriber = void 0;
const promise_pool_1 = require("@supercharge/promise-pool");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const events_1 = require("../../../common/events/events");
const Account_model_1 = require("../../Accounts/models/Account.model");
let DecrementUncategorizedTransactionOnCategorizeSubscriber = class DecrementUncategorizedTransactionOnCategorizeSubscriber {
    constructor(accountModel) {
        this.accountModel = accountModel;
    }
    async decrementUnCategorizedTransactionsOnCategorized({ uncategorizedTransactions, trx, }) {
        await promise_pool_1.default.withConcurrency(1)
            .for(uncategorizedTransactions)
            .process(async (uncategorizedTransaction) => {
            if (uncategorizedTransaction.isPending) {
                return;
            }
            await this.accountModel()
                .query(trx)
                .findById(uncategorizedTransaction.accountId)
                .decrement('uncategorizedTransactions', 1);
        });
    }
    async incrementUnCategorizedTransactionsOnUncategorized({ uncategorizedTransactions, trx, }) {
        await promise_pool_1.default.withConcurrency(1)
            .for(uncategorizedTransactions)
            .process(async (uncategorizedTransaction) => {
            if (uncategorizedTransaction.isPending) {
                return;
            }
            await this.accountModel()
                .query(trx)
                .findById(uncategorizedTransaction.accountId)
                .increment('uncategorizedTransactions', 1);
        });
    }
    async incrementUncategoirzedTransactionsOnCreated({ uncategorizedTransaction, trx, }) {
        if (!uncategorizedTransaction.accountId)
            return;
        if (uncategorizedTransaction.isPending)
            return;
        await this.accountModel()
            .query(trx)
            .findById(uncategorizedTransaction.accountId)
            .increment('uncategorizedTransactions', 1);
    }
};
exports.DecrementUncategorizedTransactionOnCategorizeSubscriber = DecrementUncategorizedTransactionOnCategorizeSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.cashflow.onTransactionCategorized),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DecrementUncategorizedTransactionOnCategorizeSubscriber.prototype, "decrementUnCategorizedTransactionsOnCategorized", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.cashflow.onTransactionUncategorized),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DecrementUncategorizedTransactionOnCategorizeSubscriber.prototype, "incrementUnCategorizedTransactionsOnUncategorized", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.cashflow.onTransactionUncategorizedCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DecrementUncategorizedTransactionOnCategorizeSubscriber.prototype, "incrementUncategoirzedTransactionsOnCreated", null);
exports.DecrementUncategorizedTransactionOnCategorizeSubscriber = DecrementUncategorizedTransactionOnCategorizeSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [Function])
], DecrementUncategorizedTransactionOnCategorizeSubscriber);
//# sourceMappingURL=DecrementUncategorizedTransactionOnCategorize.js.map