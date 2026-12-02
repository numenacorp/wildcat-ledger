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
exports.SaleInvoiceGLEntries = void 0;
const common_1 = require("@nestjs/common");
const LedgerStorage_service_1 = require("../../Ledger/LedgerStorage.service");
const SaleInvoice_1 = require("../models/SaleInvoice");
const Account_repository_1 = require("../../Accounts/repositories/Account.repository");
const InvoiceAccrualGL_1 = require("./InvoiceAccrualGL");
let SaleInvoiceGLEntries = class SaleInvoiceGLEntries {
    constructor(ledegrRepository, accountRepository, saleInvoiceModel) {
        this.ledegrRepository = ledegrRepository;
        this.accountRepository = accountRepository;
        this.saleInvoiceModel = saleInvoiceModel;
        this.writeInvoiceGLEntries = async (saleInvoiceId, trx) => {
            const saleInvoice = await this.saleInvoiceModel()
                .query(trx)
                .findById(saleInvoiceId)
                .withGraphFetched('entries.item');
            const ARAccount = await this.accountRepository.findOrCreateAccountReceivable(saleInvoice.currencyCode, {}, trx);
            const taxPayableAccount = await this.accountRepository.findOrCreateTaxPayable({}, trx);
            const discountAccount = await this.accountRepository.findOrCreateDiscountAccount({}, trx);
            const otherChargesAccount = await this.accountRepository.findOrCreateOtherChargesAccount({}, trx);
            const invoiceAccrualGL = new InvoiceAccrualGL_1.InvoiceAccrualGL(saleInvoice);
            invoiceAccrualGL.setARAccountId(ARAccount.id);
            invoiceAccrualGL.setTaxPayableAccountId(taxPayableAccount.id);
            invoiceAccrualGL.setDiscountAccountId(discountAccount.id);
            invoiceAccrualGL.setOtherChargesAccountId(otherChargesAccount.id);
            const ledger = invoiceAccrualGL.getInvoiceLedger();
            await this.ledegrRepository.commit(ledger, trx);
        };
        this.rewritesInvoiceGLEntries = async (saleInvoiceId, trx) => {
            await this.revertInvoiceGLEntries(saleInvoiceId, trx);
            await this.writeInvoiceGLEntries(saleInvoiceId, trx);
        };
        this.revertInvoiceGLEntries = async (saleInvoiceId, trx) => {
            await this.ledegrRepository.deleteByReference(saleInvoiceId, 'SaleInvoice', trx);
        };
    }
};
exports.SaleInvoiceGLEntries = SaleInvoiceGLEntries;
exports.SaleInvoiceGLEntries = SaleInvoiceGLEntries = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService,
        Account_repository_1.AccountRepository, Function])
], SaleInvoiceGLEntries);
//# sourceMappingURL=InvoiceGLEntries.js.map