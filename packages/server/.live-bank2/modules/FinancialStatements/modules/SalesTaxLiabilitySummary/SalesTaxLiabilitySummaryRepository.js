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
exports.SalesTaxLiabilitySummaryRepository = void 0;
const accounts_1 = require("../../../../constants/accounts");
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const TaxRate_model_1 = require("../../../TaxRates/models/TaxRate.model");
const AccountTransaction_model_1 = require("../../../Accounts/models/AccountTransaction.model");
const Account_model_1 = require("../../../Accounts/models/Account.model");
const AccountingBasisService_1 = require("../../common/AccountingBasisService");
let SalesTaxLiabilitySummaryRepository = class SalesTaxLiabilitySummaryRepository {
    constructor() {
        this.getTaxRates = () => {
            return this.taxRateModel().query().orderBy('name', 'desc');
        };
        this.taxesSalesSumGroupedByRateId = async () => {
            const incomeAccounts = await this.accountModel()
                .query()
                .whereIn('accountType', [
                accounts_1.ACCOUNT_TYPE.INCOME,
                accounts_1.ACCOUNT_TYPE.OTHER_INCOME,
            ]);
            const incomeAccountsIds = incomeAccounts.map((account) => account.id);
            const groupedTaxesById = await this.accountTransactionModel()
                .query()
                .whereIn('account_id', incomeAccountsIds)
                .whereNot('tax_rate_id', null)
                .modify('filterDateRange', this.filter.fromDate, this.filter.toDate)
                .modify('filterByBasis', this.basis)
                .groupBy('tax_rate_id')
                .select(['tax_rate_id'])
                .sum('credit as credit')
                .sum('debit as debit');
            return (0, lodash_1.keyBy)(groupedTaxesById, 'taxRateId');
        };
    }
    async load(filter) {
        this.filter = filter;
        await this.initAccountingBasis();
        await this.initTaxRates();
        await this.initTaxesPayableByTaxRateId();
        await this.initAccountTransactionsByTaxRateId();
    }
    async initAccountingBasis() {
        this.basis = await this.accountingBasisService.resolve(this.filter.basis);
    }
    async initTaxRates() {
        const taxRates = await this.getTaxRates();
        this.taxRates = taxRates;
    }
    async initAccountTransactionsByTaxRateId() {
        const transactionsByTaxRateId = await this.taxesSalesSumGroupedByRateId();
        this.accountTransactionsByTaxRateId = transactionsByTaxRateId;
    }
    async initTaxesPayableByTaxRateId() {
        const payableTaxes = await this.getTaxesPayableSumGroupedByRateId();
        this.taxesPayableByTaxRateId = payableTaxes;
    }
    async getTaxesPayableSumGroupedByRateId() {
        const taxPayableAccounts = await this.accountModel()
            .query()
            .whereIn('accountType', [accounts_1.ACCOUNT_TYPE.TAX_PAYABLE]);
        const payableAccountsIds = taxPayableAccounts.map((account) => account.id);
        const groupedTaxesById = await this.accountTransactionModel()
            .query()
            .whereIn('account_id', payableAccountsIds)
            .whereNot('tax_rate_id', null)
            .modify('filterDateRange', this.filter.fromDate, this.filter.toDate)
            .modify('filterByBasis', this.basis)
            .groupBy('tax_rate_id')
            .select(['tax_rate_id'])
            .sum('credit as credit')
            .sum('debit as debit');
        return (0, lodash_1.keyBy)(groupedTaxesById, 'taxRateId');
    }
};
exports.SalesTaxLiabilitySummaryRepository = SalesTaxLiabilitySummaryRepository;
__decorate([
    (0, common_1.Inject)(TaxRate_model_1.TaxRateModel.name),
    __metadata("design:type", Function)
], SalesTaxLiabilitySummaryRepository.prototype, "taxRateModel", void 0);
__decorate([
    (0, common_1.Inject)(AccountTransaction_model_1.AccountTransaction.name),
    __metadata("design:type", Function)
], SalesTaxLiabilitySummaryRepository.prototype, "accountTransactionModel", void 0);
__decorate([
    (0, common_1.Inject)(Account_model_1.Account.name),
    __metadata("design:type", Function)
], SalesTaxLiabilitySummaryRepository.prototype, "accountModel", void 0);
__decorate([
    (0, common_1.Inject)(AccountingBasisService_1.AccountingBasisService),
    __metadata("design:type", AccountingBasisService_1.AccountingBasisService)
], SalesTaxLiabilitySummaryRepository.prototype, "accountingBasisService", void 0);
exports.SalesTaxLiabilitySummaryRepository = SalesTaxLiabilitySummaryRepository = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.TRANSIENT })
], SalesTaxLiabilitySummaryRepository);
//# sourceMappingURL=SalesTaxLiabilitySummaryRepository.js.map