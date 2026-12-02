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
exports.GeneralLedgerRepository = void 0;
const moment = require("moment");
const lodash_1 = require("lodash");
const AccountTransaction_model_1 = require("../../../Accounts/models/AccountTransaction.model");
const Contact_1 = require("../../../Contacts/models/Contact");
const Account_repository_1 = require("../../../Accounts/repositories/Account.repository");
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const transform_to_key_1 = require("../../../../utils/transform-to-key");
const Ledger_1 = require("../../../Ledger/Ledger");
const AccountingBasisService_1 = require("../../common/AccountingBasisService");
let GeneralLedgerRepository = class GeneralLedgerRepository {
    constructor() {
        this.accountNodesIncludeTransactions = [];
        this.accountNodeInclude = [];
    }
    setFilter(filter) {
        this.filter = filter;
    }
    async asyncInitialize() {
        await this.initTenant();
        await this.initBasis();
        await this.initAccounts();
        await this.initAccountsGraph();
        await this.initContacts();
        await this.initAccountsOpeningBalance();
        this.initAccountNodesIncludeTransactions();
        await this.initTransactions();
        this.initAccountNodesIncluded();
    }
    async initTenant() {
        this.tenant = await this.tenancyContext.getTenant(true);
    }
    async initBasis() {
        this.basis = await this.accountingBasisService.resolve(this.filter.basis);
    }
    async initAccounts() {
        this.accounts = (await this.accountRepository
            .all()
            .orderBy('name', 'ASC'));
    }
    async initAccountsGraph() {
        this.accountsGraph = await this.accountRepository.getDependencyGraph();
    }
    async initContacts() {
        this.contacts = await this.contactModel().query();
        this.contactsById = (0, transform_to_key_1.transformToMap)(this.contacts, 'id');
    }
    async initTransactions() {
        this.transactions = await this.accountTransactionModel()
            .query()
            .onBuild((query) => {
            query.modify('filterDateRange', this.filter.fromDate, this.filter.toDate);
            if (!(0, lodash_1.isEmpty)(this.filter.branchesIds)) {
                query.modify('filterByBranches', this.filter.branchesIds);
            }
            query.modify('filterByBasis', this.basis);
            query.orderBy('date', 'ASC');
            if (this.filter.accountsIds?.length > 0) {
                query.whereIn('accountId', this.accountNodesIncludeTransactions);
            }
            query.withGraphFetched('account');
        });
        this.transactionsLedger = Ledger_1.Ledger.fromTransactions(this.transactions);
    }
    async initAccountsOpeningBalance() {
        this.openingBalanceTransactions = await this.accountTransactionModel()
            .query()
            .onBuild((query) => {
            const toDate = moment(this.filter.fromDate).subtract(1, 'day');
            query.modify('sumationCreditDebit');
            query.modify('filterDateRange', null, toDate);
            if (!(0, lodash_1.isEmpty)(this.filter.branchesIds)) {
                query.modify('filterByBranches', this.filter.branchesIds);
            }
            query.modify('filterByBasis', this.basis);
            query.withGraphFetched('account');
        });
        this.openingBalanceTransactionsLedger = Ledger_1.Ledger.fromTransactions(this.openingBalanceTransactions);
    }
    initAccountNodesIncludeTransactions() {
        if ((0, lodash_1.isEmpty)(this.filter.accountsIds)) {
            return;
        }
        const childrenNodeIds = this.filter.accountsIds?.map((accountId) => {
            return this.accountsGraph.dependenciesOf(accountId);
        });
        const nodeIds = [...this.filter.accountsIds, ...childrenNodeIds];
        this.accountNodesIncludeTransactions = (0, lodash_1.uniq)((0, lodash_1.flatten)(nodeIds));
    }
    initAccountNodesIncluded() {
        if ((0, lodash_1.isEmpty)(this.filter.accountsIds)) {
            return;
        }
        const nodeIds = this.filter.accountsIds.map((accountId) => {
            const childrenIds = this.accountsGraph.dependenciesOf(accountId);
            const parentIds = this.accountsGraph.dependantsOf(accountId);
            return [...childrenIds, ...parentIds];
        });
        this.accountNodeInclude = (0, lodash_1.uniq)((0, lodash_1.flatten)([...this.filter.accountsIds, ...nodeIds]));
    }
};
exports.GeneralLedgerRepository = GeneralLedgerRepository;
__decorate([
    (0, common_1.Inject)(Account_repository_1.AccountRepository),
    __metadata("design:type", Account_repository_1.AccountRepository)
], GeneralLedgerRepository.prototype, "accountRepository", void 0);
__decorate([
    (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name),
    __metadata("design:type", Function)
], GeneralLedgerRepository.prototype, "accountTransactionModel", void 0);
__decorate([
    (0, common_1.Inject)(Contact_1.Contact.name),
    __metadata("design:type", Function)
], GeneralLedgerRepository.prototype, "contactModel", void 0);
__decorate([
    (0, common_1.Inject)(TenancyContext_service_1.TenancyContext),
    __metadata("design:type", TenancyContext_service_1.TenancyContext)
], GeneralLedgerRepository.prototype, "tenancyContext", void 0);
__decorate([
    (0, common_1.Inject)(AccountingBasisService_1.AccountingBasisService),
    __metadata("design:type", AccountingBasisService_1.AccountingBasisService)
], GeneralLedgerRepository.prototype, "accountingBasisService", void 0);
exports.GeneralLedgerRepository = GeneralLedgerRepository = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.TRANSIENT })
], GeneralLedgerRepository);
//# sourceMappingURL=GeneralLedgerRepository.js.map