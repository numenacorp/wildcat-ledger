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
exports.BankingTransactionsApplication = void 0;
const common_1 = require("@nestjs/common");
const DeleteCashflowTransaction_service_1 = require("./commands/DeleteCashflowTransaction.service");
const CreateBankTransaction_service_1 = require("./commands/CreateBankTransaction.service");
const GetBankTransaction_service_1 = require("./queries/GetBankTransaction.service");
const GetBankAccounts_service_1 = require("./queries/GetBankAccounts.service");
const GetBankAccountTransactions_service_1 = require("./queries/GetBankAccountTransactions/GetBankAccountTransactions.service");
const GetUncategorizedTransactions_1 = require("./queries/GetUncategorizedTransactions");
const GetUncategorizedBankTransaction_service_1 = require("./queries/GetUncategorizedBankTransaction.service");
const GetPendingBankAccountTransaction_service_1 = require("./queries/GetPendingBankAccountTransaction.service");
const GetAutofillCategorizeTransaction_service_1 = require("./queries/GetAutofillCategorizeTransaction/GetAutofillCategorizeTransaction.service");
let BankingTransactionsApplication = class BankingTransactionsApplication {
    constructor(createTransactionService, deleteTransactionService, getCashflowTransactionService, getBankAccountsService, getBankAccountTransactionsService, getBankAccountUncategorizedTransitionsService, getBankAccountUncategorizedTransactionService, getPendingBankAccountTransactionsService, getAutofillCategorizeTransactionService) {
        this.createTransactionService = createTransactionService;
        this.deleteTransactionService = deleteTransactionService;
        this.getCashflowTransactionService = getCashflowTransactionService;
        this.getBankAccountsService = getBankAccountsService;
        this.getBankAccountTransactionsService = getBankAccountTransactionsService;
        this.getBankAccountUncategorizedTransitionsService = getBankAccountUncategorizedTransitionsService;
        this.getBankAccountUncategorizedTransactionService = getBankAccountUncategorizedTransactionService;
        this.getPendingBankAccountTransactionsService = getPendingBankAccountTransactionsService;
        this.getAutofillCategorizeTransactionService = getAutofillCategorizeTransactionService;
    }
    createTransaction(transactionDTO) {
        return this.createTransactionService.newCashflowTransaction(transactionDTO);
    }
    deleteTransaction(cashflowTransactionId) {
        return this.deleteTransactionService.deleteCashflowTransaction(cashflowTransactionId);
    }
    getBankAccountTransactions(query) {
        return this.getBankAccountTransactionsService.bankAccountTransactions(query);
    }
    getTransaction(cashflowTransactionId) {
        return this.getCashflowTransactionService.getBankTransaction(cashflowTransactionId);
    }
    getBankAccounts(filterDTO) {
        return this.getBankAccountsService.getBankAccounts(filterDTO);
    }
    getBankAccountUncategorizedTransactions(accountId, query) {
        return this.getBankAccountUncategorizedTransitionsService.getTransactions(accountId, query);
    }
    getUncategorizedTransaction(uncategorizedTransactionId) {
        return this.getBankAccountUncategorizedTransactionService.getTransaction(uncategorizedTransactionId);
    }
    getPendingBankAccountTransactions(filter) {
        return this.getPendingBankAccountTransactionsService.getPendingTransactions(filter);
    }
    getAutofillCategorizeTransaction(uncategorizeTransactionsId) {
        return this.getAutofillCategorizeTransactionService.getAutofillCategorizeTransaction(uncategorizeTransactionsId);
    }
};
exports.BankingTransactionsApplication = BankingTransactionsApplication;
exports.BankingTransactionsApplication = BankingTransactionsApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateBankTransaction_service_1.CreateBankTransactionService,
        DeleteCashflowTransaction_service_1.DeleteCashflowTransaction,
        GetBankTransaction_service_1.GetBankTransactionService,
        GetBankAccounts_service_1.GetBankAccountsService,
        GetBankAccountTransactions_service_1.GetBankAccountTransactionsService,
        GetUncategorizedTransactions_1.GetUncategorizedTransactions,
        GetUncategorizedBankTransaction_service_1.GetUncategorizedBankTransactionService,
        GetPendingBankAccountTransaction_service_1.GetPendingBankAccountTransactions,
        GetAutofillCategorizeTransaction_service_1.GetAutofillCategorizeTransactionService])
], BankingTransactionsApplication);
//# sourceMappingURL=BankingTransactionsApplication.service.js.map