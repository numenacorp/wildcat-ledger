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
exports.CreditNoteGLEntries = void 0;
const CreditNoteAccrualGL_1 = require("./CreditNoteAccrualGL");
const common_1 = require("@nestjs/common");
const LedgerStorage_service_1 = require("../../Ledger/LedgerStorage.service");
const CreditNote_1 = require("../models/CreditNote");
const Account_repository_1 = require("../../Accounts/repositories/Account.repository");
let CreditNoteGLEntries = class CreditNoteGLEntries {
    constructor(ledgerStorage, accountRepository, creditNoteModel) {
        this.ledgerStorage = ledgerStorage;
        this.accountRepository = accountRepository;
        this.creditNoteModel = creditNoteModel;
        this.revertVendorCreditGLEntries = async (creditNoteId, trx) => {
            await this.ledgerStorage.deleteByReference(creditNoteId, 'CreditNote', trx);
        };
        this.createVendorCreditGLEntries = async (creditNoteId, trx) => {
            const creditNoteWithItems = await CreditNote_1.CreditNote.query(trx)
                .findById(creditNoteId)
                .withGraphFetched('entries.item');
            const ARAccount = await this.accountRepository.findOrCreateAccountReceivable(creditNoteWithItems.currencyCode);
            const discountAccount = await this.accountRepository.findOrCreateDiscountAccount({});
            const adjustmentAccount = await this.accountRepository.findOrCreateOtherChargesAccount({});
            const creditNoteLedger = new CreditNoteAccrualGL_1.CreditNoteAccrualGL(creditNoteWithItems)
                .setARAccountId(ARAccount.id)
                .setDiscountAccountId(discountAccount.id)
                .setAdjustmentAccountId(adjustmentAccount.id)
                .getCreditNoteLedger();
            await this.ledgerStorage.commit(creditNoteLedger, trx);
        };
        this.editVendorCreditGLEntries = async (creditNoteId, trx) => {
            await this.revertVendorCreditGLEntries(creditNoteId, trx);
            await this.createVendorCreditGLEntries(creditNoteId, trx);
        };
    }
};
exports.CreditNoteGLEntries = CreditNoteGLEntries;
exports.CreditNoteGLEntries = CreditNoteGLEntries = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(CreditNote_1.CreditNote.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService,
        Account_repository_1.AccountRepository, Function])
], CreditNoteGLEntries);
//# sourceMappingURL=CreditNoteGLEntries.js.map