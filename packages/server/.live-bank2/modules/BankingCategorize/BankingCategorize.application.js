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
exports.BankingCategorizeApplication = void 0;
const CategorizeBankTransaction_1 = require("./commands/CategorizeBankTransaction");
const UncategorizeBankTransaction_service_1 = require("./commands/UncategorizeBankTransaction.service");
const UncategorizeBankTransactionsBulk_service_1 = require("./commands/UncategorizeBankTransactionsBulk.service");
const CategorizeTransactionAsExpense_1 = require("./commands/CategorizeTransactionAsExpense");
const CreateUncategorizedTransaction_service_1 = require("./commands/CreateUncategorizedTransaction.service");
const common_1 = require("@nestjs/common");
let BankingCategorizeApplication = class BankingCategorizeApplication {
    constructor(categorizeBankTransaction, uncategorizeBankTransaction, uncategorizeBankTransactionsBulk, categorizeTransactionAsExpense, createUncategorizedTransaction) {
        this.categorizeBankTransaction = categorizeBankTransaction;
        this.uncategorizeBankTransaction = uncategorizeBankTransaction;
        this.uncategorizeBankTransactionsBulk = uncategorizeBankTransactionsBulk;
        this.categorizeTransactionAsExpense = categorizeTransactionAsExpense;
        this.createUncategorizedTransaction = createUncategorizedTransaction;
    }
    categorizeTransaction(uncategorizedTransactionId, categorizeDTO) {
        return this.categorizeBankTransaction.categorize(uncategorizedTransactionId, categorizeDTO);
    }
    uncategorizeTransaction(uncategorizedTransactionId) {
        return this.uncategorizeBankTransaction.uncategorize(uncategorizedTransactionId);
    }
    uncategorizeTransactionsBulk(uncategorizedTransactionIds) {
        return this.uncategorizeBankTransactionsBulk.uncategorizeBulk(uncategorizedTransactionIds);
    }
    categorizeTransactionAsExpenseType(cashflowTransactionId, transactionDTO) {
        return this.categorizeTransactionAsExpense.categorize(cashflowTransactionId, transactionDTO);
    }
    createUncategorizedBankTransaction(createDTO, trx) {
        return this.createUncategorizedTransaction.create(createDTO, trx);
    }
};
exports.BankingCategorizeApplication = BankingCategorizeApplication;
exports.BankingCategorizeApplication = BankingCategorizeApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CategorizeBankTransaction_1.CategorizeBankTransaction,
        UncategorizeBankTransaction_service_1.UncategorizeBankTransactionService,
        UncategorizeBankTransactionsBulk_service_1.UncategorizeBankTransactionsBulk,
        CategorizeTransactionAsExpense_1.CategorizeTransactionAsExpense,
        CreateUncategorizedTransaction_service_1.CreateUncategorizedTransactionService])
], BankingCategorizeApplication);
//# sourceMappingURL=BankingCategorize.application.js.map