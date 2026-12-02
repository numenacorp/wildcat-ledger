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
exports.AccountRepository = void 0;
const common_1 = require("@nestjs/common");
const TenantRepository_1 = require("../../../common/repository/TenantRepository");
const TenancyDB_constants_1 = require("../../Tenancy/TenancyDB/TenancyDB.constants");
const Account_model_1 = require("../models/Account.model");
const nestjs_i18n_1 = require("nestjs-i18n");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const Accounts_constants_1 = require("../Accounts.constants");
let AccountRepository = class AccountRepository extends TenantRepository_1.TenantRepository {
    constructor(i18n, tenancyContext, tenantDBKnex) {
        super();
        this.i18n = i18n;
        this.tenancyContext = tenancyContext;
        this.tenantDBKnex = tenantDBKnex;
        this.findOrCreateAccountReceivable = async (currencyCode = '', extraAttrs = {}, trx) => {
            let result = await this.model
                .query(trx)
                .onBuild((query) => {
                if (currencyCode) {
                    query.where('currencyCode', currencyCode);
                }
                query.where('accountType', 'accounts-receivable');
            })
                .first();
            if (!result) {
                result = await this.model.query(trx).insertAndFetch({
                    name: this.i18n.t('account.accounts_receivable.currency', {
                        args: { currency: currencyCode },
                    }),
                    accountType: 'accounts-receivable',
                    currencyCode,
                    active: true,
                    ...extraAttrs,
                });
            }
            return result;
        };
        this.findOrCreateAccountsPayable = async (currencyCode = '', extraAttrs = {}, trx) => {
            let result = await this.model
                .query(trx)
                .onBuild((query) => {
                if (currencyCode) {
                    query.where('currencyCode', currencyCode);
                }
                query.where('accountType', 'accounts-payable');
            })
                .first();
            if (!result) {
                result = await this.model.query(trx).insertAndFetch({
                    name: this.i18n.t('account.accounts_payable.currency', {
                        args: { currency: currencyCode },
                    }),
                    accountType: 'accounts-payable',
                    currencyCode,
                    active: true,
                    ...extraAttrs,
                });
            }
            return result;
        };
    }
    get model() {
        return Account_model_1.Account.bindKnex(this.tenantDBKnex());
    }
    async getDependencyGraph(withRelation, trx) {
        const accounts = await this.all(withRelation, trx);
        return this.model.toDependencyGraph(accounts);
    }
    findBySlug(slug) {
        return this.findOne({ slug });
    }
    activateById(userId) {
        return super.update({ active: 1 }, { id: userId });
    }
    inactivateById(userId) {
        return super.update({ active: 0 }, { id: userId });
    }
    async activateByIds(userIds, trx) {
        const results = await this.model
            .query(trx)
            .whereIn('id', userIds)
            .patch({ active: true });
        return results;
    }
    async inactivateByIds(userIds, trx) {
        const results = await this.model
            .query(trx)
            .whereIn('id', userIds)
            .patch({ active: false });
        return results;
    }
    async findOrCreateTaxPayable(extraAttrs = {}, trx) {
        let result = await this.model
            .query(trx)
            .findOne({ slug: Accounts_constants_1.TaxPayableAccount.slug, ...extraAttrs });
        if (!result) {
            result = await this.model.query(trx).insertAndFetch({
                ...Accounts_constants_1.TaxPayableAccount,
                ...extraAttrs,
            });
        }
        return result;
    }
    async findOrCreateUnearnedRevenue(extraAttrs = {}, trx) {
        const tenantMeta = await this.tenancyContext.getTenantMetadata();
        const _extraAttrs = {
            currencyCode: tenantMeta.baseCurrency,
            ...extraAttrs,
        };
        let result = await this.model
            .query(trx)
            .findOne({ slug: Accounts_constants_1.UnearnedRevenueAccount.slug, ..._extraAttrs });
        if (!result) {
            result = await this.model.query(trx).insertAndFetch({
                ...Accounts_constants_1.UnearnedRevenueAccount,
                ..._extraAttrs,
            });
        }
        return result;
    }
    async findOrCreatePrepardExpenses(extraAttrs = {}, trx) {
        const tenantMeta = await this.tenancyContext.getTenantMetadata();
        const _extraAttrs = {
            currencyCode: tenantMeta.baseCurrency,
            ...extraAttrs,
        };
        let result = await this.model
            .query(trx)
            .findOne({ slug: Accounts_constants_1.PrepardExpenses.slug, ..._extraAttrs });
        if (!result) {
            result = await this.model.query(trx).insertAndFetch({
                ...Accounts_constants_1.PrepardExpenses,
                ..._extraAttrs,
            });
        }
        return result;
    }
    async findOrCreateStripeClearing(extraAttrs = {}, trx) {
        const tenantMeta = await this.tenancyContext.getTenantMetadata();
        const _extraAttrs = {
            currencyCode: tenantMeta.baseCurrency,
            ...extraAttrs,
        };
        let result = await this.model
            .query(trx)
            .findOne({ slug: Accounts_constants_1.StripeClearingAccount.slug, ..._extraAttrs });
        if (!result) {
            result = await this.model.query(trx).insertAndFetch({
                ...Accounts_constants_1.StripeClearingAccount,
                ..._extraAttrs,
            });
        }
        return result;
    }
    async findOrCreateDiscountAccount(extraAttrs = {}, trx) {
        const tenantMeta = await this.tenancyContext.getTenantMetadata();
        const _extraAttrs = {
            currencyCode: tenantMeta.baseCurrency,
            ...extraAttrs,
        };
        let result = await this.model
            .query(trx)
            .findOne({ slug: Accounts_constants_1.DiscountExpenseAccount.slug, ..._extraAttrs });
        if (!result) {
            result = await this.model.query(trx).insertAndFetch({
                ...Accounts_constants_1.DiscountExpenseAccount,
                ..._extraAttrs,
            });
        }
        return result;
    }
    async findOrCreatePurchaseDiscountAccount(extraAttrs = {}, trx) {
        const tenantMeta = await this.tenancyContext.getTenantMetadata();
        const _extraAttrs = {
            currencyCode: tenantMeta.baseCurrency,
            ...extraAttrs,
        };
        let result = await this.model
            .query(trx)
            .findOne({ slug: Accounts_constants_1.PurchaseDiscountAccount.slug, ..._extraAttrs });
        if (!result) {
            result = await this.model.query(trx).insertAndFetch({
                ...Accounts_constants_1.PurchaseDiscountAccount,
                ..._extraAttrs,
            });
        }
        return result;
    }
    async findOrCreateOtherChargesAccount(extraAttrs = {}, trx) {
        const tenantMeta = await this.tenancyContext.getTenantMetadata();
        const _extraAttrs = {
            currencyCode: tenantMeta.baseCurrency,
            ...extraAttrs,
        };
        let result = await this.model
            .query(trx)
            .findOne({ slug: Accounts_constants_1.OtherChargesAccount.slug, ..._extraAttrs });
        if (!result) {
            result = await this.model.query(trx).insertAndFetch({
                ...Accounts_constants_1.OtherChargesAccount,
                ..._extraAttrs,
            });
        }
        return result;
    }
    async findOrCreateOtherExpensesAccount(extraAttrs = {}, trx) {
        const tenantMeta = await this.tenancyContext.getTenantMetadata();
        const _extraAttrs = {
            currencyCode: tenantMeta.baseCurrency,
            ...extraAttrs,
        };
        let result = await this.model
            .query(trx)
            .findOne({ slug: Accounts_constants_1.OtherExpensesAccount.slug, ..._extraAttrs });
        if (!result) {
            result = await this.model.query(trx).insertAndFetch({
                ...Accounts_constants_1.OtherExpensesAccount,
                ..._extraAttrs,
            });
        }
        return result;
    }
};
exports.AccountRepository = AccountRepository;
exports.AccountRepository = AccountRepository = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.REQUEST }),
    __param(2, (0, common_1.Inject)(TenancyDB_constants_1.TENANCY_DB_CONNECTION)),
    __metadata("design:paramtypes", [nestjs_i18n_1.I18nService,
        TenancyContext_service_1.TenancyContext, Function])
], AccountRepository);
//# sourceMappingURL=Account.repository.js.map