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
exports.BankingMatchingApplication = void 0;
const common_1 = require("@nestjs/common");
const GetMatchedTransactions_service_1 = require("./queries/GetMatchedTransactions.service");
const MatchTransactions_1 = require("./commands/MatchTransactions");
const UnmatchMatchedTransaction_service_1 = require("./commands/UnmatchMatchedTransaction.service");
let BankingMatchingApplication = class BankingMatchingApplication {
    constructor(getMatchedTransactionsService, matchTransactionService, unmatchMatchedTransactionService) {
        this.getMatchedTransactionsService = getMatchedTransactionsService;
        this.matchTransactionService = matchTransactionService;
        this.unmatchMatchedTransactionService = unmatchMatchedTransactionService;
    }
    getMatchedTransactions(uncategorizedTransactionsIds, filter) {
        return this.getMatchedTransactionsService.getMatchedTransactions(uncategorizedTransactionsIds, filter);
    }
    matchTransaction(uncategorizedTransactionId, matchedTransactionsDto) {
        return this.matchTransactionService.matchTransaction(uncategorizedTransactionId, matchedTransactionsDto);
    }
    unmatchMatchedTransaction(uncategorizedTransactionId) {
        return this.unmatchMatchedTransactionService.unmatchMatchedTransaction(uncategorizedTransactionId);
    }
};
exports.BankingMatchingApplication = BankingMatchingApplication;
exports.BankingMatchingApplication = BankingMatchingApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [GetMatchedTransactions_service_1.GetMatchedTransactions,
        MatchTransactions_1.MatchBankTransactions,
        UnmatchMatchedTransaction_service_1.UnmatchMatchedBankTransaction])
], BankingMatchingApplication);
//# sourceMappingURL=BankingMatchingApplication.js.map