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
exports.TransactionsByVendorRepository = void 0;
const moment = require("moment");
const fp_1 = require("../../../../common/fp");
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const AccountTransaction_model_1 = require("../../../Accounts/models/AccountTransaction.model");
const Account_model_1 = require("../../../Accounts/models/Account.model");
const Vendor_1 = require("../../../Vendors/models/Vendor");
const accounts_1 = require("../../../../constants/accounts");
const TransactionsByContactRepository_1 = require("../TransactionsByContact/TransactionsByContactRepository");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const Account_repository_1 = require("../../../Accounts/repositories/Account.repository");
const Ledger_1 = require("../../../Ledger/Ledger");
let TransactionsByVendorRepository = class TransactionsByVendorRepository extends TransactionsByContactRepository_1.TransactionsByContactRepository {
    setFilter(filter) {
        this.filter = filter;
    }
    async asyncInit() {
        await this.initBaseCurrency();
        await this.initVendors();
        await this.initAccountsGraph();
        await this.initPeriodEntries();
        await this.initLedger();
    }
    async initBaseCurrency() {
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        this.baseCurrency = tenantMetadata.baseCurrency;
    }
    async initVendors() {
        const vendors = await this.getVendors(this.filter.vendorsIds);
        this.vendors = vendors;
    }
    async initAccountsGraph() {
        this.accountsGraph = await this.accountRepository.getDependencyGraph();
    }
    async initPeriodEntries() {
        this.reportEntries = await this.getReportEntries(this.filter.fromDate, this.filter.toDate);
    }
    async initLedger() {
        this.ledger = new Ledger_1.Ledger(this.reportEntries);
    }
    async getVendorsOpeningBalanceEntries(openingDate, customersIds) {
        const openingTransactions = await this.getVendorsOpeningBalance(openingDate, customersIds);
        return openingTransactions
            .map((trans) => (0, fp_1.assoc)('accountNormal', 'credit', trans))
            .map((trans) => (0, fp_1.assoc)('date', openingDate, trans));
    }
    async getVendorsPeriodEntries(fromDate, toDate) {
        const transactions = await this.getVendorsPeriodTransactions(fromDate, toDate);
        return transactions
            .map((trans) => (0, fp_1.assoc)('accountNormal', 'credit', trans))
            .map((trans) => ({
            ...trans,
            referenceTypeFormatted: trans.referenceTypeFormatted,
        }));
    }
    async getReportEntries(fromDate, toDate) {
        const openingBalanceDate = moment(fromDate).subtract(1, 'days').toDate();
        return [
            ...(await this.getVendorsOpeningBalanceEntries(openingBalanceDate)),
            ...(await this.getVendorsPeriodEntries(fromDate, toDate)),
        ];
    }
    async getVendors(vendorsIds) {
        return await this.vendorModel()
            .query()
            .onBuild((q) => {
            q.orderBy('displayName');
            if (!(0, lodash_1.isEmpty)(vendorsIds)) {
                q.whereIn('id', vendorsIds);
            }
        });
    }
    async getPayableAccounts() {
        const accounts = await this.accountModel()
            .query()
            .where('accountType', accounts_1.ACCOUNT_TYPE.ACCOUNTS_PAYABLE);
        return accounts;
    }
    async getVendorsOpeningBalance(openingDate, customersIds) {
        const payableAccounts = await this.getPayableAccounts();
        const payableAccountsIds = (0, lodash_1.map)(payableAccounts, 'id');
        const openingTransactions = await this.accountTransactionModel()
            .query()
            .modify('contactsOpeningBalance', openingDate, payableAccountsIds, customersIds);
        return openingTransactions;
    }
    async getVendorsPeriodTransactions(fromDate, toDate) {
        const receivableAccounts = await this.getPayableAccounts();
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
exports.TransactionsByVendorRepository = TransactionsByVendorRepository;
__decorate([
    (0, common_1.Inject)(TenancyContext_service_1.TenancyContext),
    __metadata("design:type", TenancyContext_service_1.TenancyContext)
], TransactionsByVendorRepository.prototype, "tenancyContext", void 0);
__decorate([
    (0, common_1.Inject)(Account_repository_1.AccountRepository),
    __metadata("design:type", Account_repository_1.AccountRepository)
], TransactionsByVendorRepository.prototype, "accountRepository", void 0);
__decorate([
    (0, common_1.Inject)(Vendor_1.Vendor.name),
    __metadata("design:type", Function)
], TransactionsByVendorRepository.prototype, "vendorModel", void 0);
__decorate([
    (0, common_1.Inject)(Account_model_1.Account.name),
    __metadata("design:type", Function)
], TransactionsByVendorRepository.prototype, "accountModel", void 0);
__decorate([
    (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name),
    __metadata("design:type", Function)
], TransactionsByVendorRepository.prototype, "accountTransactionModel", void 0);
exports.TransactionsByVendorRepository = TransactionsByVendorRepository = __decorate([
    (0, common_1.Injectable)()
], TransactionsByVendorRepository);
//# sourceMappingURL=TransactionsByVendorRepository.js.map