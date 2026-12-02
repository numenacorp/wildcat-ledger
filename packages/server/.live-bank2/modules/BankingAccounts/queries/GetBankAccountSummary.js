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
exports.GetBankAccountSummary = void 0;
const common_1 = require("@nestjs/common");
const Account_model_1 = require("../../Accounts/models/Account.model");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const objection_1 = require("objection");
const MatchedBankTransaction_1 = require("../../BankingMatching/models/MatchedBankTransaction");
const RecognizedBankTransaction_1 = require("../../BankingTranasctionsRegonize/models/RecognizedBankTransaction");
let GetBankAccountSummary = class GetBankAccountSummary {
    constructor(accountModel, uncategorizedBankTransactionModel, matchedBankTransactionModel, recognizedBankTransaction, tenantDb) {
        this.accountModel = accountModel;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
        this.matchedBankTransactionModel = matchedBankTransactionModel;
        this.recognizedBankTransaction = recognizedBankTransaction;
        this.tenantDb = tenantDb;
    }
    async getBankAccountSummary(bankAccountId) {
        const bankAccount = await this.accountModel()
            .query()
            .findById(bankAccountId)
            .throwIfNotFound();
        await (0, objection_1.initialize)(this.tenantDb(), [
            this.uncategorizedBankTransactionModel(),
            this.matchedBankTransactionModel(),
            this.recognizedBankTransaction(),
        ]);
        const commonQuery = (q) => {
            q.where('accountId', bankAccountId);
            q.modify('notExcluded');
            q.modify('notCategorized');
        };
        const uncategorizedTranasctionsCount = await this.uncategorizedBankTransactionModel()
            .query()
            .onBuild((q) => {
            commonQuery(q);
            q.withGraphJoined('matchedBankTransactions');
            q.whereNull('matchedBankTransactions.id');
            q.modify('notPending');
            q.count('uncategorized_cashflow_transactions.id as total');
            q.first();
        });
        const recognizedTransactionsCount = await this.uncategorizedBankTransactionModel()
            .query()
            .onBuild((q) => {
            commonQuery(q);
            q.withGraphJoined('recognizedTransaction');
            q.whereNotNull('recognizedTransaction.id');
            q.modify('notPending');
            q.count('uncategorized_cashflow_transactions.id as total');
            q.first();
        });
        const excludedTransactionsCount = await this.uncategorizedBankTransactionModel()
            .query()
            .onBuild((q) => {
            q.where('accountId', bankAccountId);
            q.modify('excluded');
            q.modify('notPending');
            q.count('uncategorized_cashflow_transactions.id as total');
            q.first();
        });
        const pendingTransactionsCount = await this.uncategorizedBankTransactionModel()
            .query()
            .onBuild((q) => {
            q.where('accountId', bankAccountId);
            q.modify('pending');
            q.count('uncategorized_cashflow_transactions.id as total');
            q.first();
        });
        const totalUncategorizedTransactions = uncategorizedTranasctionsCount?.total || 0;
        const totalRecognizedTransactions = recognizedTransactionsCount?.total || 0;
        const totalExcludedTransactions = excludedTransactionsCount?.total || 0;
        const totalPendingTransactions = pendingTransactionsCount?.total || 0;
        return {
            name: bankAccount.name,
            totalUncategorizedTransactions,
            totalRecognizedTransactions,
            totalExcludedTransactions,
            totalPendingTransactions,
        };
    }
};
exports.GetBankAccountSummary = GetBankAccountSummary;
exports.GetBankAccountSummary = GetBankAccountSummary = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(1, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __param(2, (0, common_1.Inject)(MatchedBankTransaction_1.MatchedBankTransaction.name)),
    __param(3, (0, common_1.Inject)(RecognizedBankTransaction_1.RecognizedBankTransaction.name)),
    __param(4, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [Function, Function, Function, Function, Function])
], GetBankAccountSummary);
//# sourceMappingURL=GetBankAccountSummary.js.map