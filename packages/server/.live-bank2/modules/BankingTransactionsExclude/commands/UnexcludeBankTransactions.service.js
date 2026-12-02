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
exports.UnexcludeBankTransactionsService = void 0;
const common_1 = require("@nestjs/common");
const promise_pool_1 = require("@supercharge/promise-pool");
const lodash_1 = require("lodash");
const UnexcludeBankTransaction_service_1 = require("./UnexcludeBankTransaction.service");
let UnexcludeBankTransactionsService = class UnexcludeBankTransactionsService {
    constructor(unexcludeBankTransaction) {
        this.unexcludeBankTransaction = unexcludeBankTransaction;
    }
    async unexcludeBankTransactions(bankTransactionIds) {
        const _bankTransactionIds = (0, lodash_1.uniq)((0, lodash_1.castArray)(bankTransactionIds));
        await promise_pool_1.PromisePool.withConcurrency(1)
            .for(_bankTransactionIds)
            .process((bankTransactionId) => {
            return this.unexcludeBankTransaction.unexcludeBankTransaction(bankTransactionId);
        });
    }
};
exports.UnexcludeBankTransactionsService = UnexcludeBankTransactionsService;
exports.UnexcludeBankTransactionsService = UnexcludeBankTransactionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [UnexcludeBankTransaction_service_1.UnexcludeBankTransactionService])
], UnexcludeBankTransactionsService);
//# sourceMappingURL=UnexcludeBankTransactions.service.js.map