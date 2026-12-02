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
exports.SaleReceiptGLEntries = void 0;
const common_1 = require("@nestjs/common");
const LedgerStorage_service_1 = require("../../Ledger/LedgerStorage.service");
const SaleReceipt_1 = require("../models/SaleReceipt");
const Account_repository_1 = require("../../Accounts/repositories/Account.repository");
const SaleReceiptGL_1 = require("./SaleReceiptGL");
let SaleReceiptGLEntries = class SaleReceiptGLEntries {
    constructor(ledgerStorage, accountRepository, saleReceiptModel) {
        this.ledgerStorage = ledgerStorage;
        this.accountRepository = accountRepository;
        this.saleReceiptModel = saleReceiptModel;
        this.writeIncomeGLEntries = async (saleReceiptId, trx) => {
            const saleReceipt = await this.saleReceiptModel()
                .query(trx)
                .findById(saleReceiptId)
                .withGraphFetched('entries.item');
            const discountAccount = await this.accountRepository.findOrCreateDiscountAccount({}, trx);
            const otherChargesAccount = await this.accountRepository.findOrCreateOtherChargesAccount({}, trx);
            const incomeLedger = new SaleReceiptGL_1.SaleReceiptGL(saleReceipt)
                .setDiscountAccountId(discountAccount.id)
                .setOtherChargesAccountId(otherChargesAccount.id)
                .getIncomeLedger();
            await this.ledgerStorage.commit(incomeLedger, trx);
        };
        this.revertReceiptGLEntries = async (saleReceiptId, trx) => {
            await this.ledgerStorage.deleteByReference(saleReceiptId, 'SaleReceipt', trx);
        };
        this.rewriteReceiptGLEntries = async (saleReceiptId, trx) => {
            await this.revertReceiptGLEntries(saleReceiptId, trx);
            await this.writeIncomeGLEntries(saleReceiptId, trx);
        };
    }
};
exports.SaleReceiptGLEntries = SaleReceiptGLEntries;
exports.SaleReceiptGLEntries = SaleReceiptGLEntries = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(SaleReceipt_1.SaleReceipt.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService,
        Account_repository_1.AccountRepository, Function])
], SaleReceiptGLEntries);
//# sourceMappingURL=SaleReceiptGLEntries.js.map