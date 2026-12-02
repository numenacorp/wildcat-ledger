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
exports.RefundVendorCreditGLEntries = void 0;
const LedgerStorage_service_1 = require("../../Ledger/LedgerStorage.service");
const common_1 = require("@nestjs/common");
const RefundVendorCredit_1 = require("../models/RefundVendorCredit");
const Ledger_1 = require("../../Ledger/Ledger");
const Account_model_1 = require("../../Accounts/models/Account.model");
const Account_1 = require("../../../interfaces/Account");
const Account_repository_1 = require("../../Accounts/repositories/Account.repository");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
const RefundVendorCreditCashGL_1 = require("./RefundVendorCreditCashGL");
let RefundVendorCreditGLEntries = class RefundVendorCreditGLEntries {
    constructor(ledgerStorage, accountRepository, accountModel, refundVendorCreditModel) {
        this.ledgerStorage = ledgerStorage;
        this.accountRepository = accountRepository;
        this.accountModel = accountModel;
        this.refundVendorCreditModel = refundVendorCreditModel;
        this.getRefundVendorCreditCommonGLEntry = (refundVendorCredit) => {
            const model = refundVendorCredit;
            return {
                currencyCode: refundVendorCredit.currencyCode,
                exchangeRate: refundVendorCredit.exchangeRate,
                transactionType: 'RefundVendorCredit',
                transactionId: refundVendorCredit.id,
                date: refundVendorCredit.date,
                userId: refundVendorCredit.vendorCredit?.userId,
                referenceNumber: refundVendorCredit.referenceNo,
                createdAt: model.createdAt,
                indexGroup: 10,
                credit: 0,
                debit: 0,
                note: refundVendorCredit.description,
                branchId: refundVendorCredit.branchId,
                basis: AccountingBasis_1.AccountingBasis.Accrual,
            };
        };
        this.getRefundVendorCreditGLPayableEntry = (refundVendorCredit, APAccountId) => {
            const commonEntry = this.getRefundVendorCreditCommonGLEntry(refundVendorCredit);
            return {
                ...commonEntry,
                credit: refundVendorCredit.amount,
                accountId: APAccountId,
                contactId: refundVendorCredit.vendorCredit.vendorId,
                index: 1,
                accountNormal: Account_1.AccountNormal.CREDIT,
            };
        };
        this.getRefundVendorCreditGLDepositEntry = (refundVendorCredit) => {
            const commonEntry = this.getRefundVendorCreditCommonGLEntry(refundVendorCredit);
            return {
                ...commonEntry,
                debit: refundVendorCredit.amount,
                accountId: refundVendorCredit.depositAccountId,
                index: 2,
                accountNormal: Account_1.AccountNormal.DEBIT,
            };
        };
        this.getRefundVendorCreditGLedger = async (refundVendorCredit, APAccountId, trx) => {
            const accrualLedger = new Ledger_1.Ledger(this.getRefundVendorCreditGLEntries(refundVendorCredit, APAccountId));
            const purchaseDiscountAccount = await this.accountRepository.findOrCreatePurchaseDiscountAccount({}, trx);
            const otherExpensesAccount = await this.accountRepository.findOrCreateOtherExpensesAccount({}, trx);
            const refundVendorCreditCashGL = new RefundVendorCreditCashGL_1.RefundVendorCreditCashGL(refundVendorCredit)
                .setPurchaseDiscountAccountId(purchaseDiscountAccount.id)
                .setOtherExpensesAccountId(otherExpensesAccount.id);
            const cashLedger = refundVendorCreditCashGL.getLedger();
            return new Ledger_1.Ledger([
                ...accrualLedger.getEntries(),
                ...cashLedger.getEntries(),
            ]);
        };
        this.createRefundVendorCreditGLEntries = async (refundVendorCreditId, trx) => {
            const refundVendorCredit = await this.refundVendorCreditModel()
                .query(trx)
                .findById(refundVendorCreditId)
                .withGraphFetched('vendorCredit.entries.item');
            const APAccount = await this.accountRepository.findOrCreateAccountsPayable(refundVendorCredit.currencyCode, {}, trx);
            const ledger = await this.getRefundVendorCreditGLedger(refundVendorCredit, APAccount.id, trx);
            await this.ledgerStorage.commit(ledger, trx);
        };
        this.revertRefundVendorCreditGLEntries = async (refundVendorCreditId, trx) => {
            await this.ledgerStorage.deleteByReference(refundVendorCreditId, 'RefundVendorCredit', trx);
        };
    }
    getRefundVendorCreditGLEntries(refundVendorCredit, APAccountId) {
        const payableEntry = this.getRefundVendorCreditGLPayableEntry(refundVendorCredit, APAccountId);
        const depositEntry = this.getRefundVendorCreditGLDepositEntry(refundVendorCredit);
        return [payableEntry, depositEntry];
    }
};
exports.RefundVendorCreditGLEntries = RefundVendorCreditGLEntries;
exports.RefundVendorCreditGLEntries = RefundVendorCreditGLEntries = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(3, (0, common_1.Inject)(RefundVendorCredit_1.RefundVendorCredit.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService,
        Account_repository_1.AccountRepository, Function, Function])
], RefundVendorCreditGLEntries);
//# sourceMappingURL=RefundVendorCreditGLEntries.js.map