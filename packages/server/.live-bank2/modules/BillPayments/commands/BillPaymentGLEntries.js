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
exports.BillPaymentGLEntries = void 0;
const BillPaymentAccrualGL_1 = require("./BillPaymentAccrualGL");
const BillPaymentCashGL_1 = require("./BillPaymentCashGL");
const common_1 = require("@nestjs/common");
const LedgerStorage_service_1 = require("../../Ledger/LedgerStorage.service");
const Ledger_1 = require("../../Ledger/Ledger");
const Account_model_1 = require("../../Accounts/models/Account.model");
const BillPayment_1 = require("../models/BillPayment");
const Account_repository_1 = require("../../Accounts/repositories/Account.repository");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let BillPaymentGLEntries = class BillPaymentGLEntries {
    constructor(ledgerStorage, accountRepository, tenancyContext, billPaymentModel, accountModel) {
        this.ledgerStorage = ledgerStorage;
        this.accountRepository = accountRepository;
        this.tenancyContext = tenancyContext;
        this.billPaymentModel = billPaymentModel;
        this.accountModel = accountModel;
        this.writePaymentGLEntries = async (billPaymentId, trx) => {
            const payment = await this.billPaymentModel()
                .query(trx)
                .findById(billPaymentId)
                .withGraphFetched('entries.bill.entries.item');
            const tenantMeta = await this.tenancyContext.getTenantMetadata();
            const ledger = await this.getBillPaymentGLedger(payment, tenantMeta.baseCurrency, trx);
            await this.ledgerStorage.commit(ledger, trx);
        };
        this.rewritePaymentGLEntries = async (billPaymentId, trx) => {
            await this.revertPaymentGLEntries(billPaymentId, trx);
            await this.writePaymentGLEntries(billPaymentId, trx);
        };
        this.revertPaymentGLEntries = async (billPaymentId, trx) => {
            await this.ledgerStorage.deleteByReference(billPaymentId, 'BillPayment', trx);
        };
        this.getBillPaymentGLedger = async (billPayment, baseCurrency, trx) => {
            const APAccount = await this.accountRepository.findOrCreateAccountsPayable(billPayment.currencyCode, {}, trx);
            const EXGainLossAccount = await this.accountModel()
                .query(trx)
                .modify('findBySlug', 'exchange-grain-loss')
                .first();
            const billPaymentAccrualGL = new BillPaymentAccrualGL_1.BillPaymentAccrualGL(billPayment)
                .setAPAccountId(APAccount.id)
                .setGainLossAccountId(EXGainLossAccount.id)
                .setBaseCurrency(baseCurrency);
            const accrualLedger = billPaymentAccrualGL.getBillPaymentLedger();
            const taxPayableAccount = await this.accountRepository.findOrCreateTaxPayable({}, trx);
            const purchaseDiscountAccount = await this.accountRepository.findOrCreatePurchaseDiscountAccount({}, trx);
            const otherExpensesAccount = await this.accountRepository.findOrCreateOtherExpensesAccount({}, trx);
            const billPaymentCashGL = new BillPaymentCashGL_1.BillPaymentCashGL(billPayment)
                .setTaxPayableAccountId(taxPayableAccount.id)
                .setPurchaseDiscountAccountId(purchaseDiscountAccount.id)
                .setOtherExpensesAccountId(otherExpensesAccount.id);
            const cashLedger = billPaymentCashGL.getLedger();
            return new Ledger_1.Ledger([
                ...accrualLedger.getEntries(),
                ...cashLedger.getEntries(),
            ]);
        };
    }
};
exports.BillPaymentGLEntries = BillPaymentGLEntries;
exports.BillPaymentGLEntries = BillPaymentGLEntries = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(BillPayment_1.BillPayment.name)),
    __param(4, (0, common_1.Inject)(Account_model_1.Account.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService,
        Account_repository_1.AccountRepository,
        TenancyContext_service_1.TenancyContext, Function, Function])
], BillPaymentGLEntries);
//# sourceMappingURL=BillPaymentGLEntries.js.map