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
exports.DecrementUncategorizedTransactionOnExclude = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const Account_model_1 = require("../../Accounts/models/Account.model");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
const events_1 = require("../../../common/events/events");
let DecrementUncategorizedTransactionOnExclude = class DecrementUncategorizedTransactionOnExclude {
    constructor(account, uncategorizedBankTransaction) {
        this.account = account;
        this.uncategorizedBankTransaction = uncategorizedBankTransaction;
    }
    async decrementUnCategorizedTransactionsOnExclude({ uncategorizedTransactionId, trx, }) {
        const transaction = await this.uncategorizedBankTransaction()
            .query(trx)
            .findById(uncategorizedTransactionId);
        await this.account()
            .query(trx)
            .findById(transaction.accountId)
            .decrement('uncategorizedTransactions', 1);
    }
    async incrementUnCategorizedTransactionsOnUnexclude({ uncategorizedTransactionId, trx, }) {
        const transaction = await this.uncategorizedBankTransaction()
            .query(trx)
            .findById(uncategorizedTransactionId);
        await this.account()
            .query(trx)
            .findById(transaction.accountId)
            .increment('uncategorizedTransactions', 1);
    }
};
exports.DecrementUncategorizedTransactionOnExclude = DecrementUncategorizedTransactionOnExclude;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankTransactions.onExcluded),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DecrementUncategorizedTransactionOnExclude.prototype, "decrementUnCategorizedTransactionsOnExclude", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bankTransactions.onUnexcluded),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DecrementUncategorizedTransactionOnExclude.prototype, "incrementUnCategorizedTransactionsOnUnexclude", null);
exports.DecrementUncategorizedTransactionOnExclude = DecrementUncategorizedTransactionOnExclude = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(1, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [Function, Function])
], DecrementUncategorizedTransactionOnExclude);
//# sourceMappingURL=DecrementUncategorizedTransactionOnExclude.js.map