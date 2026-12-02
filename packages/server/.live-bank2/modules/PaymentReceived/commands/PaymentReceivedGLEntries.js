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
exports.PaymentReceivedGLEntries = void 0;
const PaymentReceivedAccrualGL_1 = require("./PaymentReceivedAccrualGL");
const PaymentReceivedCashGL_1 = require("./PaymentReceivedCashGL");
const PaymentReceivedCostGLEntries_1 = require("./PaymentReceivedCostGLEntries");
const PaymentReceived_1 = require("../models/PaymentReceived");
const LedgerStorage_service_1 = require("../../Ledger/LedgerStorage.service");
const Ledger_1 = require("../../Ledger/Ledger");
const Account_repository_1 = require("../../Accounts/repositories/Account.repository");
const common_1 = require("@nestjs/common");
const common_2 = require("@nestjs/common");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
let PaymentReceivedGLEntries = class PaymentReceivedGLEntries {
    constructor(ledgerStorage, accountRepository, tenancyContext, paymentReceivedCostGLEntries, paymentReceivedModel) {
        this.ledgerStorage = ledgerStorage;
        this.accountRepository = accountRepository;
        this.tenancyContext = tenancyContext;
        this.paymentReceivedCostGLEntries = paymentReceivedCostGLEntries;
        this.paymentReceivedModel = paymentReceivedModel;
        this.writePaymentGLEntries = async (paymentReceiveId, trx) => {
            const tenantMeta = await this.tenancyContext.getTenantMetadata();
            const paymentReceive = await this.paymentReceivedModel()
                .query(trx)
                .findById(paymentReceiveId)
                .withGraphFetched('entries.invoice.entries');
            const ledger = await this.getPaymentReceiveGLedger(paymentReceive, tenantMeta.baseCurrency, trx);
            await this.ledgerStorage.commit(ledger, trx);
        };
        this.revertPaymentGLEntries = async (paymentReceiveId, trx) => {
            await this.ledgerStorage.deleteByReference(paymentReceiveId, 'PaymentReceive', trx);
        };
        this.rewritePaymentGLEntries = async (paymentReceiveId, trx) => {
            await this.revertPaymentGLEntries(paymentReceiveId, trx);
            await this.writePaymentGLEntries(paymentReceiveId, trx);
        };
        this.getPaymentReceiveAccrualLedger = async (paymentReceive, baseCurrencyCode, trx) => {
            const receivableAccount = await this.accountRepository.findOrCreateAccountReceivable(paymentReceive.currencyCode, {}, trx);
            const exGainLossAccount = (await this.accountRepository.findBySlug('exchange-grain-loss'));
            const paymentReceivedAccrualGL = new PaymentReceivedAccrualGL_1.PaymentReceivedAccrualGL(paymentReceive)
                .setARAccountId(receivableAccount.id)
                .setExchangeGainOrLossAccountId(exGainLossAccount.id)
                .setBaseCurrencyCode(baseCurrencyCode);
            return paymentReceivedAccrualGL.getLedger();
        };
        this.getPaymentReceiveCashLedger = async (paymentReceive, trx) => {
            const taxPayableAccount = await this.accountRepository.findOrCreateTaxPayable({}, trx);
            const discountAccount = await this.accountRepository.findOrCreateDiscountAccount({}, trx);
            const otherChargesAccount = await this.accountRepository.findOrCreateOtherChargesAccount({}, trx);
            const paymentReceivedCashGL = new PaymentReceivedCashGL_1.PaymentReceivedCashGL(paymentReceive)
                .setTaxPayableAccountId(taxPayableAccount.id)
                .setDiscountAccountId(discountAccount.id)
                .setOtherChargesAccountId(otherChargesAccount.id);
            return paymentReceivedCashGL.getLedger();
        };
        this.getPaymentReceiveGLedger = async (paymentReceive, baseCurrencyCode, trx) => {
            const accrualLedger = await this.getPaymentReceiveAccrualLedger(paymentReceive, baseCurrencyCode, trx);
            const cashLedger = await this.getPaymentReceiveCashLedger(paymentReceive, trx);
            const costLedger = await this.paymentReceivedCostGLEntries.getPaymentCostLedger(paymentReceive, trx);
            return new Ledger_1.Ledger([
                ...accrualLedger.getEntries(),
                ...cashLedger.getEntries(),
                ...costLedger.getEntries(),
            ]);
        };
    }
};
exports.PaymentReceivedGLEntries = PaymentReceivedGLEntries;
exports.PaymentReceivedGLEntries = PaymentReceivedGLEntries = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_2.Inject)(PaymentReceived_1.PaymentReceived.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService,
        Account_repository_1.AccountRepository,
        TenancyContext_service_1.TenancyContext,
        PaymentReceivedCostGLEntries_1.PaymentReceivedCostGLEntries, Function])
], PaymentReceivedGLEntries);
//# sourceMappingURL=PaymentReceivedGLEntries.js.map