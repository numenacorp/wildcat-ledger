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
exports.TransactionsByCustomersRepository = void 0;
const moment = require("moment");
const fp_1 = require("../../../../common/fp");
const accounts_1 = require("../../../../constants/accounts");
const Account_model_1 = require("../../../Accounts/models/Account.model");
const AccountTransaction_model_1 = require("../../../Accounts/models/AccountTransaction.model");
const Customer_1 = require("../../../Customers/models/Customer");
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const Account_repository_1 = require("../../../Accounts/repositories/Account.repository");
const Ledger_1 = require("../../../Ledger/Ledger");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const TransactionsByContactRepository_1 = require("../TransactionsByContact/TransactionsByContactRepository");
let TransactionsByCustomersRepository = class TransactionsByCustomersRepository extends TransactionsByContactRepository_1.TransactionsByContactRepository {
    async asyncInit() {
        await this.initAccountsGraph();
        await this.initCustomers();
        await this.initOpeningBalanceEntries();
        await this.initCustomersPeriodsEntries();
        await this.initLedger();
        await this.initBaseCurrency();
    }
    setFilter(filter) {
        this.filter = filter;
    }
    async initAccountsGraph() {
        const accountsGraph = await this.accountRepository.getDependencyGraph();
        this.accountsGraph = accountsGraph;
    }
    async initCustomers() {
        const customers = await this.getCustomers(this.filter.customersIds);
        this.customers = customers;
    }
    async initOpeningBalanceEntries() {
        const openingBalanceDate = moment(this.filter.fromDate)
            .subtract(1, 'days')
            .toDate();
        const openingBalanceEntries = await this.getCustomersOpeningBalanceEntries(openingBalanceDate);
        this.openingBalanceEntries = openingBalanceEntries;
    }
    async initCustomersPeriodsEntries() {
        const customersTransactions = await this.getCustomersPeriodsEntries(this.filter.fromDate, this.filter.toDate);
        this.customersPeriodsEntries = customersTransactions;
    }
    async initLedger() {
        const journalTransactions = [
            ...this.openingBalanceEntries,
            ...this.customersPeriodsEntries,
        ];
        this.ledger = new Ledger_1.Ledger(journalTransactions);
    }
    async initBaseCurrency() {
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        this.baseCurrency = tenantMetadata.baseCurrency;
    }
    async getCustomersOpeningBalanceEntries(openingDate, customersIds) {
        const openingTransactions = await this.getCustomersOpeningBalanceTransactions(openingDate, customersIds);
        return openingTransactions
            .map((trans) => (0, fp_1.assoc)('accountNormal', 'debit', trans))
            .map((trans) => (0, fp_1.assoc)('date', openingDate, trans));
    }
    async getCustomersPeriodsEntries(fromDate, toDate) {
        const transactions = await this.getCustomersPeriodTransactions(fromDate, toDate);
        return transactions
            .map((trans) => (0, fp_1.assoc)('accountNormal', 'debit', trans))
            .map((trans) => ({
            ...trans,
            referenceTypeFormatted: '',
        }));
    }
    async getCustomers(customersIds) {
        return this.customerModel()
            .query()
            .onBuild((q) => {
            q.orderBy('displayName');
            if (!(0, lodash_1.isEmpty)(customersIds)) {
                q.whereIn('id', customersIds);
            }
        });
    }
    async getReceivableAccounts() {
        const accounts = await this.accountModel()
            .query()
            .where('accountType', accounts_1.ACCOUNT_TYPE.ACCOUNTS_RECEIVABLE);
        return accounts;
    }
    async getCustomersOpeningBalanceTransactions(openingDate, customersIds) {
        const receivableAccounts = await this.getReceivableAccounts();
        const receivableAccountsIds = (0, lodash_1.map)(receivableAccounts, 'id');
        const openingTransactions = await this.accountTransactionModel()
            .query()
            .modify('contactsOpeningBalance', openingDate, receivableAccountsIds, customersIds);
        return openingTransactions;
    }
    async getCustomersPeriodTransactions(fromDate, toDate) {
        const receivableAccounts = await this.getReceivableAccounts();
        const receivableAccountsIds = (0, lodash_1.map)(receivableAccounts, 'id');
        const transactions = await this.accountTransactionModel()
            .query()
            .onBuild((query) => {
            query.modify('filterDateRange', fromDate, toDate);
            query.whereNot('contactId', null);
            query.whereIn('accountId', receivableAccountsIds);
        });
        return transactions;
    }
};
exports.TransactionsByCustomersRepository = TransactionsByCustomersRepository;
__decorate([
    (0, common_1.Inject)(Customer_1.Customer.name),
    __metadata("design:type", Function)
], TransactionsByCustomersRepository.prototype, "customerModel", void 0);
__decorate([
    (0, common_1.Inject)(Account_model_1.Account.name),
    __metadata("design:type", Function)
], TransactionsByCustomersRepository.prototype, "accountModel", void 0);
__decorate([
    (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name),
    __metadata("design:type", Function)
], TransactionsByCustomersRepository.prototype, "accountTransactionModel", void 0);
__decorate([
    (0, common_1.Inject)(Account_repository_1.AccountRepository),
    __metadata("design:type", Account_repository_1.AccountRepository)
], TransactionsByCustomersRepository.prototype, "accountRepository", void 0);
__decorate([
    (0, common_1.Inject)(TenancyContext_service_1.TenancyContext),
    __metadata("design:type", TenancyContext_service_1.TenancyContext)
], TransactionsByCustomersRepository.prototype, "tenancyContext", void 0);
exports.TransactionsByCustomersRepository = TransactionsByCustomersRepository = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.TRANSIENT })
], TransactionsByCustomersRepository);
//# sourceMappingURL=TransactionsByCustomersRepository.js.map