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
exports.GetMatchedTransactions = void 0;
const R = require("ramda");
const moment = require("moment");
const lodash_1 = require("lodash");
const promise_pool_1 = require("@supercharge/promise-pool");
const common_1 = require("@nestjs/common");
const GetMatchedTransactionsByExpenses_1 = require("./GetMatchedTransactionsByExpenses");
const GetMatchedTransactionsByBills_service_1 = require("./GetMatchedTransactionsByBills.service");
const GetMatchedTransactionsByManualJournals_service_1 = require("./GetMatchedTransactionsByManualJournals.service");
const GetMatchedTransactionsByCashflow_1 = require("./GetMatchedTransactionsByCashflow");
const GetMatchedTransactionsByInvoices_service_1 = require("./GetMatchedTransactionsByInvoices.service");
const UncategorizedBankTransaction_1 = require("../../BankingTransactions/models/UncategorizedBankTransaction");
const _utils_1 = require("../_utils");
let GetMatchedTransactions = class GetMatchedTransactions {
    constructor(getMatchedInvoicesService, getMatchedBillsService, getMatchedManualJournalService, getMatchedExpensesService, getMatchedCashflowService, uncategorizedBankTransactionModel) {
        this.getMatchedInvoicesService = getMatchedInvoicesService;
        this.getMatchedBillsService = getMatchedBillsService;
        this.getMatchedManualJournalService = getMatchedManualJournalService;
        this.getMatchedExpensesService = getMatchedExpensesService;
        this.getMatchedCashflowService = getMatchedCashflowService;
        this.uncategorizedBankTransactionModel = uncategorizedBankTransactionModel;
    }
    get registered() {
        return [
            { type: 'SaleInvoice', service: this.getMatchedInvoicesService },
            { type: 'Bill', service: this.getMatchedBillsService },
            { type: 'Expense', service: this.getMatchedExpensesService },
            { type: 'ManualJournal', service: this.getMatchedManualJournalService },
            { type: 'Cashflow', service: this.getMatchedCashflowService },
        ];
    }
    async getMatchedTransactions(uncategorizedTransactionIds, filter) {
        const uncategorizedTransactions = await this.uncategorizedBankTransactionModel()
            .query()
            .whereIn('id', uncategorizedTransactionIds)
            .throwIfNotFound();
        const totalPending = (0, lodash_1.sumBy)(uncategorizedTransactions, 'amount');
        const filtered = filter.transactionType
            ? this.registered.filter((item) => item.type === filter.transactionType)
            : this.registered;
        const matchedTransactions = await promise_pool_1.PromisePool.withConcurrency(2)
            .for(filtered)
            .process(async ({ type: _type, service }) => {
            return service.getMatchedTransactions(filter);
        });
        const { perfectMatches, possibleMatches } = this.groupMatchedResults(uncategorizedTransactions, matchedTransactions);
        return {
            perfectMatches,
            possibleMatches,
            totalPending,
        };
    }
    groupMatchedResults(uncategorizedTransactions, matchedTransactions) {
        const results = R.compose(R.flatten)(matchedTransactions?.results);
        const firstUncategorized = (0, lodash_1.first)(uncategorizedTransactions);
        const amount = (0, lodash_1.sumBy)(uncategorizedTransactions, 'amount');
        const date = firstUncategorized.date;
        const closestResullts = (0, _utils_1.sortClosestMatchTransactions)(amount, date, results);
        const perfectMatches = R.filter((match) => match.amount === amount && moment(match.date).isSame(date, 'day'), closestResullts);
        const possibleMatches = R.difference(closestResullts, perfectMatches);
        const totalPending = (0, lodash_1.sumBy)(uncategorizedTransactions, 'amount');
        return { perfectMatches, possibleMatches, totalPending };
    }
};
exports.GetMatchedTransactions = GetMatchedTransactions;
exports.GetMatchedTransactions = GetMatchedTransactions = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)(UncategorizedBankTransaction_1.UncategorizedBankTransaction.name)),
    __metadata("design:paramtypes", [GetMatchedTransactionsByInvoices_service_1.GetMatchedTransactionsByInvoices,
        GetMatchedTransactionsByBills_service_1.GetMatchedTransactionsByBills,
        GetMatchedTransactionsByManualJournals_service_1.GetMatchedTransactionsByManualJournals,
        GetMatchedTransactionsByExpenses_1.GetMatchedTransactionsByExpenses,
        GetMatchedTransactionsByCashflow_1.GetMatchedTransactionsByCashflow, Function])
], GetMatchedTransactions);
//# sourceMappingURL=GetMatchedTransactions.service.js.map