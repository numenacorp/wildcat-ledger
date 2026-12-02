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
exports.CashFlowRepository = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
const lodash_1 = require("lodash");
const Account_model_1 = require("../../../Accounts/models/Account.model");
const AccountTransaction_model_1 = require("../../../Accounts/models/AccountTransaction.model");
let CashFlowRepository = class CashFlowRepository {
    constructor(accountModel, accountTransactionModel) {
        this.accountModel = accountModel;
        this.accountTransactionModel = accountTransactionModel;
        this.commonFilterBranchesQuery = (query, knexQuery) => {
            if (!(0, lodash_1.isEmpty)(query.branchesIds)) {
                knexQuery.modify('filterByBranches', query.branchesIds);
            }
            knexQuery.modify('filterByBasis', query.basis);
        };
    }
    getGroupTypeFromPeriodsType(displayType) {
        const displayTypes = {
            year: 'year',
            day: 'day',
            month: 'month',
            quarter: 'month',
            week: 'day',
        };
        return displayTypes[displayType] || 'month';
    }
    async cashFlowAccounts() {
        const accounts = await this.accountModel().query();
        return accounts;
    }
    async cashAtBeginningTotalTransactions(filter) {
        const cashBeginningPeriod = moment(filter.fromDate)
            .subtract(1, 'day')
            .toDate();
        const transactions = await this.accountTransactionModel()
            .query()
            .onBuild((query) => {
            query.modify('creditDebitSummation');
            query.select('accountId');
            query.max('date as date');
            query.groupBy('accountId');
            query.withGraphFetched('account');
            query.modify('filterDateRange', null, cashBeginningPeriod);
            this.commonFilterBranchesQuery(filter, query);
        });
        return transactions;
    }
    async getAccountsTransactions(filter) {
        const groupByDateType = this.getGroupTypeFromPeriodsType(filter.displayColumnsBy);
        return await this.accountTransactionModel()
            .query()
            .onBuild((query) => {
            query.modify('creditDebitSummation');
            query.modify('groupByDateFormat', groupByDateType);
            query.select('accountId');
            query.groupBy('accountId');
            query.withGraphFetched('account');
            query.modify('filterDateRange', filter.fromDate, filter.toDate);
            this.commonFilterBranchesQuery(filter, query);
        });
    }
    async getNetIncomeTransactions(filter) {
        const groupByDateType = this.getGroupTypeFromPeriodsType(filter.displayColumnsBy);
        return await this.accountTransactionModel()
            .query()
            .onBuild((query) => {
            query.modify('creditDebitSummation');
            query.modify('groupByDateFormat', groupByDateType);
            query.select('accountId');
            query.groupBy('accountId');
            query.withGraphFetched('account');
            query.modify('filterDateRange', filter.fromDate, filter.toDate);
            this.commonFilterBranchesQuery(filter, query);
        });
    }
    async cashAtBeginningPeriodTransactions(filter) {
        const groupByDateType = this.getGroupTypeFromPeriodsType(filter.displayColumnsBy);
        return await this.accountTransactionModel()
            .query()
            .onBuild((query) => {
            query.modify('creditDebitSummation');
            query.modify('groupByDateFormat', groupByDateType);
            query.select('accountId');
            query.groupBy('accountId');
            query.withGraphFetched('account');
            query.modify('filterDateRange', filter.fromDate, filter.toDate);
            this.commonFilterBranchesQuery(filter, query);
        });
    }
};
exports.CashFlowRepository = CashFlowRepository;
exports.CashFlowRepository = CashFlowRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(1, (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name)),
    __metadata("design:paramtypes", [Function, Function])
], CashFlowRepository);
//# sourceMappingURL=CashFlowRepository.js.map