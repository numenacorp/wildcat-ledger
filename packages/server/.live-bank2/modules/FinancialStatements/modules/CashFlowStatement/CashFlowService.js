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
exports.CashFlowStatementService = void 0;
const common_1 = require("@nestjs/common");
const function_1 = require("fp-ts/function");
const fp_1 = require("../../../../common/fp");
const nestjs_i18n_1 = require("nestjs-i18n");
const CashFlow_1 = require("./CashFlow");
const CashflowSheetMeta_1 = require("./CashflowSheetMeta");
const CashFlowRepository_1 = require("./CashFlowRepository");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const Ledger_1 = require("../../../Ledger/Ledger");
const constants_1 = require("./constants");
const AccountingBasisService_1 = require("../../common/AccountingBasisService");
let CashFlowStatementService = class CashFlowStatementService {
    constructor(cashFlowRepo, cashflowSheetMeta, tenancyContext, accountingBasisService, i18n) {
        this.cashFlowRepo = cashFlowRepo;
        this.cashflowSheetMeta = cashflowSheetMeta;
        this.tenancyContext = tenancyContext;
        this.accountingBasisService = accountingBasisService;
        this.i18n = i18n;
    }
    async cashAtBeginningTransactions(filter) {
        const appendPeriodsOperToChain = (trans) => [
            ...trans,
            this.cashFlowRepo.cashAtBeginningPeriodTransactions(filter),
        ];
        const promisesChain = (0, function_1.flow)((chain) => [
            ...chain,
            this.cashFlowRepo.cashAtBeginningTotalTransactions(filter),
        ], (0, fp_1.when)((0, function_1.constant)(filter.displayColumnsType === 'date_periods'), appendPeriodsOperToChain))([]);
        const promisesResults = await Promise.all(promisesChain);
        const transactions = promisesResults.flat();
        return transactions;
    }
    async cashFlow(query) {
        const accounts = await this.cashFlowRepo.cashFlowAccounts();
        const tenant = await this.tenancyContext.getTenant(true);
        const filter = {
            ...(0, constants_1.getDefaultCashflowQuery)(),
            ...query,
        };
        filter.basis = await this.accountingBasisService.resolve(filter.basis);
        const transactions = await this.cashFlowRepo.getAccountsTransactions(filter);
        const netIncome = await this.cashFlowRepo.getNetIncomeTransactions(filter);
        const cashAtBeginningTransactions = await this.cashAtBeginningTransactions(filter);
        const ledger = Ledger_1.Ledger.fromTransactions(transactions);
        const cashLedger = Ledger_1.Ledger.fromTransactions(cashAtBeginningTransactions);
        const netIncomeLedger = Ledger_1.Ledger.fromTransactions(netIncome);
        const meta = await this.cashflowSheetMeta.meta(filter);
        const cashFlowInstance = new CashFlow_1.CashFlowStatement(accounts, ledger, cashLedger, netIncomeLedger, filter, this.i18n, {
            baseCurrency: tenant.metadata.baseCurrency,
            dateFormat: meta.dateFormat,
        });
        return {
            data: cashFlowInstance.reportData(),
            query: filter,
            meta,
        };
    }
};
exports.CashFlowStatementService = CashFlowStatementService;
exports.CashFlowStatementService = CashFlowStatementService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CashFlowRepository_1.CashFlowRepository,
        CashflowSheetMeta_1.CashflowSheetMeta,
        TenancyContext_service_1.TenancyContext,
        AccountingBasisService_1.AccountingBasisService,
        nestjs_i18n_1.I18nService])
], CashFlowStatementService);
//# sourceMappingURL=CashFlowService.js.map