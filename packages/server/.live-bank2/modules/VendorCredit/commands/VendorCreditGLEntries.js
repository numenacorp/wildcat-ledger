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
exports.VendorCreditGLEntries = void 0;
const VendorCreditAccrualGL_1 = require("./VendorCreditAccrualGL");
const LedgerStorage_service_1 = require("../../Ledger/LedgerStorage.service");
const common_1 = require("@nestjs/common");
const Account_repository_1 = require("../../Accounts/repositories/Account.repository");
const VendorCredit_1 = require("../models/VendorCredit");
let VendorCreditGLEntries = class VendorCreditGLEntries {
    constructor(ledgerStorage, accountRepository, vendorCreditModel) {
        this.ledgerStorage = ledgerStorage;
        this.accountRepository = accountRepository;
        this.vendorCreditModel = vendorCreditModel;
        this.writeVendorCreditGLEntries = async (vendorCreditId, trx) => {
            const vendorCredit = await this.vendorCreditModel()
                .query(trx)
                .findById(vendorCreditId)
                .withGraphFetched('entries.item');
            const APAccount = await this.accountRepository.findOrCreateAccountsPayable(vendorCredit.currencyCode, {}, trx);
            const purchaseDiscountAccount = await this.accountRepository.findOrCreatePurchaseDiscountAccount({}, trx);
            const otherExpensesAccount = await this.accountRepository.findOrCreateOtherExpensesAccount({}, trx);
            const vendorCreditLedger = new VendorCreditAccrualGL_1.VendorCreditAccrualGL(vendorCredit)
                .setAPAccountId(APAccount.id)
                .setPurchaseDiscountAccountId(purchaseDiscountAccount.id)
                .setOtherExpensesAccountId(otherExpensesAccount.id)
                .getVendorCreditLedger();
            await this.ledgerStorage.commit(vendorCreditLedger, trx);
        };
        this.rewriteVendorCreditGLEntries = async (vendorCreditId, trx) => {
            await this.revertVendorCreditGLEntries(vendorCreditId, trx);
            await this.writeVendorCreditGLEntries(vendorCreditId, trx);
        };
    }
    async revertVendorCreditGLEntries(vendorCreditId, trx) {
        await this.ledgerStorage.deleteByReference(vendorCreditId, 'VendorCredit', trx);
    }
};
exports.VendorCreditGLEntries = VendorCreditGLEntries;
exports.VendorCreditGLEntries = VendorCreditGLEntries = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(VendorCredit_1.VendorCredit.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService,
        Account_repository_1.AccountRepository, Function])
], VendorCreditGLEntries);
//# sourceMappingURL=VendorCreditGLEntries.js.map