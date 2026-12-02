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
exports.JournalSheetRepository = void 0;
const AccountTransaction_model_1 = require("../../../Accounts/models/AccountTransaction.model");
const Account_repository_1 = require("../../../Accounts/repositories/Account.repository");
const Contact_1 = require("../../../Contacts/models/Contact");
const Ledger_1 = require("../../../Ledger/Ledger");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const transform_to_key_1 = require("../../../../utils/transform-to-key");
const common_1 = require("@nestjs/common");
const AccountingBasisService_1 = require("../../common/AccountingBasisService");
class JournalSheetRepository {
    setFilter(filter) {
        this.filter = filter;
    }
    async load() {
        await this.initBaseCurrency();
        await this.initBasis();
        await this.initAccountsGraph();
        await this.initAccountTransactions();
        await this.initContacts();
        await this.initLedger();
    }
    async initBasis() {
        this.basis = await this.accountingBasisService.resolve(this.filter?.basis);
    }
    async initBaseCurrency() {
        const metadata = await this.tenancyContext.getTenantMetadata();
        this.baseCurrency = metadata.baseCurrency;
    }
    async initAccountsGraph() {
        const accountsGraph = await this.accountRepository.getDependencyGraph();
        this.accountsGraph = accountsGraph;
    }
    async initAccountTransactions() {
        const transactions = await this.accountTransaction()
            .query()
            .onBuild((query) => {
            if (this.filter.fromRange || this.filter.toRange) {
                query.modify('filterAmountRange', this.filter.fromRange, this.filter.toRange);
            }
            query.modify('filterDateRange', this.filter.fromDate, this.filter.toDate);
            query.orderBy(['date', 'createdAt', 'indexGroup', 'index']);
            if (this.filter.transactionType) {
                query.where('reference_type', this.filter.transactionType);
            }
            if (this.filter.transactionType && this.filter.transactionId) {
                query.where('reference_id', this.filter.transactionId);
            }
            query.modify('filterByBasis', this.basis);
            query.withGraphFetched('account');
        });
        this.accountTransactions = transactions;
    }
    async initContacts() {
        const contacts = await this.contactModel().query();
        this.contacts = contacts;
        this.contactsById = (0, transform_to_key_1.transformToMap)(contacts, 'id');
    }
    async initLedger() {
        this.ledger = Ledger_1.Ledger.fromTransactions(this.accountTransactions);
    }
}
exports.JournalSheetRepository = JournalSheetRepository;
__decorate([
    (0, common_1.Inject)(TenancyContext_service_1.TenancyContext),
    __metadata("design:type", TenancyContext_service_1.TenancyContext)
], JournalSheetRepository.prototype, "tenancyContext", void 0);
__decorate([
    (0, common_1.Inject)(Account_repository_1.AccountRepository),
    __metadata("design:type", Account_repository_1.AccountRepository)
], JournalSheetRepository.prototype, "accountRepository", void 0);
__decorate([
    (0, common_1.Inject)(Contact_1.Contact.name),
    __metadata("design:type", Function)
], JournalSheetRepository.prototype, "contactModel", void 0);
__decorate([
    (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name),
    __metadata("design:type", Function)
], JournalSheetRepository.prototype, "accountTransaction", void 0);
__decorate([
    (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name),
    __metadata("design:type", Array)
], JournalSheetRepository.prototype, "accountTransactions", void 0);
__decorate([
    (0, common_1.Inject)(AccountingBasisService_1.AccountingBasisService),
    __metadata("design:type", AccountingBasisService_1.AccountingBasisService)
], JournalSheetRepository.prototype, "accountingBasisService", void 0);
//# sourceMappingURL=JournalSheetRepository.js.map