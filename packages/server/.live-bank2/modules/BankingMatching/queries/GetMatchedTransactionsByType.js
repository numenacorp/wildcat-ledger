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
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetMatchedTransactionsByType = void 0;
const promise_pool_1 = require("@supercharge/promise-pool");
const MatchedBankTransaction_1 = require("../models/MatchedBankTransaction");
const common_1 = require("@nestjs/common");
class GetMatchedTransactionsByType {
    async getMatchedTransactions(_filter) {
        throw new Error('The `getMatchedTransactions` method is not defined for the transaction type.');
    }
    async getMatchedTransaction(_transactionId) {
        throw new Error('The `getMatchedTransaction` method is not defined for the transaction type.');
    }
    async createMatchedTransaction(uncategorizedTransactionIds, matchTransactionDTO, trx) {
        const creationResult = await promise_pool_1.default.withConcurrency(2)
            .for(uncategorizedTransactionIds)
            .process(async (uncategorizedTransactionId) => {
            await this.matchedBankTransactionModel().query(trx).insert({
                uncategorizedTransactionId,
                referenceType: matchTransactionDTO.referenceType,
                referenceId: matchTransactionDTO.referenceId,
            });
        });
        if (creationResult.errors?.length > 0) {
            throw creationResult.errors[0].raw;
        }
    }
}
exports.GetMatchedTransactionsByType = GetMatchedTransactionsByType;
__decorate([
    (0, common_1.Inject)(MatchedBankTransaction_1.MatchedBankTransaction.name),
    __metadata("design:type", Function)
], GetMatchedTransactionsByType.prototype, "matchedBankTransactionModel", void 0);
//# sourceMappingURL=GetMatchedTransactionsByType.js.map