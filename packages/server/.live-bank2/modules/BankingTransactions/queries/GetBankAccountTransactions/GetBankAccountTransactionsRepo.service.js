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
exports.GetBankAccountTransactionsRepository = void 0;
const common_1 = require("@nestjs/common");
const _utils_1 = require("./_utils");
const AccountTransaction_model_1 = require("../../../Accounts/models/AccountTransaction.model");
const UncategorizedBankTransaction_1 = require("../../models/UncategorizedBankTransaction");
const MatchedBankTransaction_1 = require("../../../BankingMatching/models/MatchedBankTransaction");
let GetBankAccountTransactionsRepository = class GetBankAccountTransactionsRepository {
    constructor(accountTransactionModel, uncategorizedBankTransactionModel, matchedBankTransactionModel) {
        this.accountTransactionModel = accountTransactionModel;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
        this.matchedBankTransactionModel = matchedBankTransactionModel;
    }
    setQuery(query) {
        this.query = query;
    }
    async asyncInit() {
        await this.initCashflowAccountTransactions();
        await this.initCashflowAccountOpeningBalance();
        await this.initCategorizedTransactions();
        await this.initMatchedTransactions();
    }
    async initCashflowAccountTransactions() {
        const { results, pagination } = await this.accountTransactionModel()
            .query()
            .where('account_id', this.query.accountId)
            .orderBy([
            { column: 'date', order: 'desc' },
            { column: 'created_at', order: 'desc' },
        ])
            .pagination(this.query.page - 1, this.query.pageSize);
        this.transactions = results;
        this.pagination = pagination;
    }
    async initCashflowAccountOpeningBalance() {
        const openingBalancesSubquery = this.accountTransactionModel()
            .query()
            .where('account_id', this.query.accountId)
            .orderBy([
            { column: 'date', order: 'desc' },
            { column: 'created_at', order: 'desc' },
        ])
            .limit(this.pagination.total)
            .offset(this.pagination.pageSize * (this.pagination.page - 1));
        const openingBalances = await this.accountTransactionModel()
            .query()
            .sum('credit as credit')
            .sum('debit as debit')
            .from(openingBalancesSubquery.as('T'))
            .first();
        const openingBalance = openingBalances.debit - openingBalances.credit;
        this.openingBalance = openingBalance;
    }
    async initCategorizedTransactions() {
        const refs = this.transactions.map((t) => [t.referenceType, t.referenceId]);
        const uncategorizedTransactions = await this.uncategorizedBankTransactionModel()
            .query()
            .whereIn(['categorizeRefType', 'categorizeRefId'], refs);
        this.uncategorizedTransactions = uncategorizedTransactions;
        this.uncategorizedTransactionsMapByRef = (0, _utils_1.groupUncategorizedTransactions)(uncategorizedTransactions);
    }
    async initMatchedTransactions() {
        const refs = this.transactions.map((t) => [t.referenceType, t.referenceId]);
        const matchedBankTransactions = await this.matchedBankTransactionModel()
            .query()
            .whereIn(['referenceType', 'referenceId'], refs);
        this.matchedBankTransactions = matchedBankTransactions;
        this.matchedBankTransactionsMapByRef = (0, _utils_1.groupMatchedBankTransactions)(matchedBankTransactions);
    }
};
exports.GetBankAccountTransactionsRepository = GetBankAccountTransactionsRepository;
exports.GetBankAccountTransactionsRepository = GetBankAccountTransactionsRepository = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.REQUEST }),
    __param(0, (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name)),
    __param(1, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __param(2, (0, common_1.Inject)(MatchedBankTransaction_1.MatchedBankTransaction.name)),
    __metadata("design:paramtypes", [Function, Function, Function])
], GetBankAccountTransactionsRepository);
//# sourceMappingURL=GetBankAccountTransactionsRepo.service.js.map