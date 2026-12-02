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
exports.ExcludeBankTransactionsApplication = void 0;
const ExcludeBankTransaction_service_1 = require("./commands/ExcludeBankTransaction.service");
const UnexcludeBankTransaction_service_1 = require("./commands/UnexcludeBankTransaction.service");
const GetExcludedBankTransactions_1 = require("./queries/GetExcludedBankTransactions");
const UnexcludeBankTransactions_service_1 = require("./commands/UnexcludeBankTransactions.service");
const ExcludeBankTransactions_service_1 = require("./commands/ExcludeBankTransactions.service");
const common_1 = require("@nestjs/common");
let ExcludeBankTransactionsApplication = class ExcludeBankTransactionsApplication {
    constructor(excludeBankTransactionService, unexcludeBankTransactionService, getExcludedBankTransactionsService, excludeBankTransactionsService, unexcludeBankTransactionsService) {
        this.excludeBankTransactionService = excludeBankTransactionService;
        this.unexcludeBankTransactionService = unexcludeBankTransactionService;
        this.getExcludedBankTransactionsService = getExcludedBankTransactionsService;
        this.excludeBankTransactionsService = excludeBankTransactionsService;
        this.unexcludeBankTransactionsService = unexcludeBankTransactionsService;
    }
    excludeBankTransaction(bankTransactionId) {
        return this.excludeBankTransactionService.excludeBankTransaction(bankTransactionId);
    }
    unexcludeBankTransaction(bankTransactionId) {
        return this.unexcludeBankTransactionService.unexcludeBankTransaction(bankTransactionId);
    }
    getExcludedBankTransactions(filter) {
        return this.getExcludedBankTransactionsService.getExcludedBankTransactions(filter);
    }
    excludeBankTransactions(bankTransactionIds) {
        return this.excludeBankTransactionsService.excludeBankTransactions(bankTransactionIds);
    }
    unexcludeBankTransactions(bankTransactionIds) {
        return this.unexcludeBankTransactionsService.unexcludeBankTransactions(bankTransactionIds);
    }
};
exports.ExcludeBankTransactionsApplication = ExcludeBankTransactionsApplication;
exports.ExcludeBankTransactionsApplication = ExcludeBankTransactionsApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [ExcludeBankTransaction_service_1.ExcludeBankTransactionService,
        UnexcludeBankTransaction_service_1.UnexcludeBankTransactionService,
        GetExcludedBankTransactions_1.GetExcludedBankTransactionsService,
        ExcludeBankTransactions_service_1.ExcludeBankTransactionsService,
        UnexcludeBankTransactions_service_1.UnexcludeBankTransactionsService])
], ExcludeBankTransactionsApplication);
//# sourceMappingURL=ExcludeBankTransactionsApplication.js.map