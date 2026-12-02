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
exports.VendorBalanceSummaryRepository = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const Ledger_1 = require("../../../Ledger/Ledger");
const AccountTransaction_model_1 = require("../../../Accounts/models/AccountTransaction.model");
const Vendor_1 = require("../../../Vendors/models/Vendor");
const Account_model_1 = require("../../../Accounts/models/Account.model");
const accounts_1 = require("../../../../constants/accounts");
let VendorBalanceSummaryRepository = class VendorBalanceSummaryRepository {
    setFilter(filter) {
        this.filter = filter;
    }
    async asyncInit() {
        await this.initVendors();
        await this.initVendorsEntries();
        await this.initLedger();
    }
    async initVendors() {
        const vendors = await this.getVendors(this.filter.vendorsIds);
        this.vendors = vendors;
    }
    async initVendorsEntries() {
        const vendorsEntries = await this.getReportVendorsEntries(this.filter.asDate);
        this.vendorEntries = vendorsEntries;
    }
    async initLedger() {
        this.ledger = new Ledger_1.Ledger(this.vendorEntries);
    }
    async getVendors(vendorsIds) {
        const vendorQuery = this.vendorModel().query().orderBy('displayName');
        if (!(0, lodash_1.isEmpty)(vendorsIds)) {
            vendorQuery.whereIn('id', vendorsIds);
        }
        return vendorQuery;
    }
    async getPayableAccounts() {
        return this.accountModel()
            .query()
            .where('accountType', accounts_1.ACCOUNT_TYPE.ACCOUNTS_PAYABLE);
    }
    async getVendorsTransactions(asDate) {
        const payableAccounts = await this.getPayableAccounts();
        const payableAccountsIds = (0, lodash_1.map)(payableAccounts, 'id');
        const customersTranasctions = await this.accountTransactionModel()
            .query()
            .onBuild((query) => {
            query.whereIn('accountId', payableAccountsIds);
            query.modify('filterDateRange', null, asDate);
            query.groupBy('contactId');
            query.sum('credit as credit');
            query.sum('debit as debit');
            query.select('contactId');
        });
        return customersTranasctions;
    }
    async getReportVendorsEntries(date) {
        const transactions = await this.getVendorsTransactions(date);
        const commonProps = { accountNormal: 'credit' };
        return transactions.map((trans) => ({
            ...commonProps,
            ...trans,
        }));
    }
};
exports.VendorBalanceSummaryRepository = VendorBalanceSummaryRepository;
__decorate([
    (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name),
    __metadata("design:type", Function)
], VendorBalanceSummaryRepository.prototype, "accountTransactionModel", void 0);
__decorate([
    (0, common_1.Inject)(Vendor_1.Vendor.name),
    __metadata("design:type", Function)
], VendorBalanceSummaryRepository.prototype, "vendorModel", void 0);
__decorate([
    (0, common_1.Inject)(Account_model_1.Account.name),
    __metadata("design:type", Function)
], VendorBalanceSummaryRepository.prototype, "accountModel", void 0);
exports.VendorBalanceSummaryRepository = VendorBalanceSummaryRepository = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.TRANSIENT })
], VendorBalanceSummaryRepository);
//# sourceMappingURL=VendorBalanceSummaryRepository.js.map