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
exports.SaleInvoiceWriteoffGLStorage = void 0;
const common_1 = require("@nestjs/common");
const Account_model_1 = require("../../../Accounts/models/Account.model");
const Account_repository_1 = require("../../../Accounts/repositories/Account.repository");
const LedgerStorage_service_1 = require("../../../Ledger/LedgerStorage.service");
const SaleInvoice_1 = require("../../models/SaleInvoice");
const SaleInvoiceWriteoffGL_1 = require("./SaleInvoiceWriteoffGL");
let SaleInvoiceWriteoffGLStorage = class SaleInvoiceWriteoffGLStorage {
    constructor(ledgerStorage, accountRepository, accountModel, saleInvoiceModel) {
        this.ledgerStorage = ledgerStorage;
        this.accountRepository = accountRepository;
        this.accountModel = accountModel;
        this.saleInvoiceModel = saleInvoiceModel;
        this.revertInvoiceWriteoffEntries = async (saleInvoiceId, trx) => {
            await this.ledgerStorage.deleteByReference(saleInvoiceId, 'InvoiceWriteOff', trx);
        };
    }
    async writeInvoiceWriteoffEntries(saleInvoiceId, trx) {
        const saleInvoice = await this.saleInvoiceModel()
            .query(trx)
            .findById(saleInvoiceId)
            .withGraphFetched('writtenoffExpenseAccount');
        const ARAccount = await this.accountRepository.findOrCreateAccountReceivable(saleInvoice.currencyCode, {}, trx);
        const ledger = new SaleInvoiceWriteoffGL_1.SaleInvoiceWriteoffGL(saleInvoice)
            .setARAccountId(ARAccount.id)
            .getInvoiceWriteoffLedger();
        return this.ledgerStorage.commit(ledger, trx);
    }
    async rewriteInvoiceWriteoffEntries(saleInvoiceId, trx) {
        await this.revertInvoiceWriteoffEntries(saleInvoiceId, trx);
        await this.writeInvoiceWriteoffEntries(saleInvoiceId, trx);
    }
};
exports.SaleInvoiceWriteoffGLStorage = SaleInvoiceWriteoffGLStorage;
exports.SaleInvoiceWriteoffGLStorage = SaleInvoiceWriteoffGLStorage = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(3, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService,
        Account_repository_1.AccountRepository, Function, Function])
], SaleInvoiceWriteoffGLStorage);
//# sourceMappingURL=SaleInvoiceWriteoffGLStorage.js.map