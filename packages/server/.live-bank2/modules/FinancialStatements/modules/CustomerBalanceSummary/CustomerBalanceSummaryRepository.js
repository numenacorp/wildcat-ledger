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
exports.CustomerBalanceSummaryRepository = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const Account_model_1 = require("../../../Accounts/models/Account.model");
const AccountTransaction_model_1 = require("../../../Accounts/models/AccountTransaction.model");
const Customer_1 = require("../../../Customers/models/Customer");
const accounts_1 = require("../../../../constants/accounts");
let CustomerBalanceSummaryRepository = class CustomerBalanceSummaryRepository {
    constructor(accountModel, accountTransactionModel, customerModel) {
        this.accountModel = accountModel;
        this.accountTransactionModel = accountTransactionModel;
        this.customerModel = customerModel;
    }
    async getCustomers(customersIds) {
        return await this.customerModel()
            .query()
            .orderBy('displayName')
            .onBuild((query) => {
            if (!(0, lodash_1.isEmpty)(customersIds)) {
                query.whereIn('id', customersIds);
            }
        });
    }
    async getReceivableAccounts() {
        return await this.accountModel()
            .query()
            .where('accountType', accounts_1.ACCOUNT_TYPE.ACCOUNTS_RECEIVABLE);
    }
    async getCustomersTransactions(asDate) {
        const receivableAccounts = await this.getReceivableAccounts();
        const receivableAccountsIds = (0, lodash_1.map)(receivableAccounts, 'id');
        const customersTranasctions = await this.accountTransactionModel()
            .query()
            .onBuild((query) => {
            query.whereIn('accountId', receivableAccountsIds);
            query.modify('filterDateRange', null, asDate);
            query.groupBy('contactId');
            query.sum('credit as credit');
            query.sum('debit as debit');
            query.select('contactId');
        });
        return customersTranasctions;
    }
};
exports.CustomerBalanceSummaryRepository = CustomerBalanceSummaryRepository;
exports.CustomerBalanceSummaryRepository = CustomerBalanceSummaryRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(1, (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name)),
    __param(2, (0, common_1.Inject)(Customer_1.Customer.name)),
    __metadata("design:paramtypes", [Function, Function, Function])
], CustomerBalanceSummaryRepository);
//# sourceMappingURL=CustomerBalanceSummaryRepository.js.map