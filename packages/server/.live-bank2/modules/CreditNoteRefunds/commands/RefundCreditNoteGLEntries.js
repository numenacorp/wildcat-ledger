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
exports.RefundCreditNoteGLEntries = void 0;
const LedgerStorage_service_1 = require("../../Ledger/LedgerStorage.service");
const common_1 = require("@nestjs/common");
const RefundCreditNote_1 = require("../models/RefundCreditNote");
const Ledger_1 = require("../../Ledger/Ledger");
const Account_model_1 = require("../../Accounts/models/Account.model");
const Account_1 = require("../../../interfaces/Account");
const AccountingBasis_1 = require("../../../common/types/AccountingBasis");
const Account_repository_1 = require("../../Accounts/repositories/Account.repository");
const RefundCreditNoteCashGL_1 = require("./RefundCreditNoteCashGL");
let RefundCreditNoteGLEntries = class RefundCreditNoteGLEntries {
    constructor(ledgerStorage, accountRepository, accountModel, refundCreditNoteModel) {
        this.ledgerStorage = ledgerStorage;
        this.accountRepository = accountRepository;
        this.accountModel = accountModel;
        this.refundCreditNoteModel = refundCreditNoteModel;
        this.getRefundCreditCommonGLEntry = (refundCreditNote) => {
            return {
                currencyCode: refundCreditNote.currencyCode,
                exchangeRate: refundCreditNote.exchangeRate,
                transactionType: 'RefundCreditNote',
                transactionId: refundCreditNote.id,
                date: refundCreditNote.date,
                userId: refundCreditNote.userId,
                referenceNumber: refundCreditNote.referenceNo,
                createdAt: refundCreditNote.createdAt,
                indexGroup: 10,
                credit: 0,
                debit: 0,
                note: refundCreditNote.description,
                branchId: refundCreditNote.branchId,
                basis: AccountingBasis_1.AccountingBasis.Accrual,
            };
        };
        this.getRefundCreditGLReceivableEntry = (refundCreditNote, ARAccountId) => {
            const commonEntry = this.getRefundCreditCommonGLEntry(refundCreditNote);
            return {
                ...commonEntry,
                debit: refundCreditNote.amount,
                accountId: ARAccountId,
                contactId: refundCreditNote.creditNote.customerId,
                index: 1,
                accountNormal: Account_1.AccountNormal.DEBIT,
            };
        };
        this.getRefundCreditGLWithdrawalEntry = (refundCreditNote) => {
            const commonEntry = this.getRefundCreditCommonGLEntry(refundCreditNote);
            return {
                ...commonEntry,
                credit: refundCreditNote.amount,
                accountId: refundCreditNote.fromAccountId,
                index: 2,
                accountNormal: Account_1.AccountNormal.DEBIT,
            };
        };
        this.getRefundCreditNoteGLedger = async (refundCreditNote, ARAccountId, trx) => {
            const accrualLedger = new Ledger_1.Ledger(this.getRefundCreditGLEntries(refundCreditNote, ARAccountId));
            const discountAccount = await this.accountRepository.findOrCreateDiscountAccount({}, trx);
            const adjustmentAccount = await this.accountRepository.findOrCreateOtherChargesAccount({}, trx);
            const refundCreditNoteCashGL = new RefundCreditNoteCashGL_1.RefundCreditNoteCashGL(refundCreditNote)
                .setDiscountAccountId(discountAccount.id)
                .setAdjustmentAccountId(adjustmentAccount.id);
            const cashLedger = refundCreditNoteCashGL.getLedger();
            return new Ledger_1.Ledger([
                ...accrualLedger.getEntries(),
                ...cashLedger.getEntries(),
            ]);
        };
        this.createRefundCreditGLEntries = async (refundCreditNoteId, trx) => {
            const refundCreditNote = await this.refundCreditNoteModel()
                .query(trx)
                .findById(refundCreditNoteId)
                .withGraphFetched('creditNote.entries.item');
            const receivableAccount = await this.accountModel()
                .query()
                .findOne('slug', 'accounts-receivable');
            const ledger = await this.getRefundCreditNoteGLedger(refundCreditNote, receivableAccount.id, trx);
            await this.ledgerStorage.commit(ledger, trx);
        };
        this.revertRefundCreditGLEntries = async (refundCreditNoteId, trx) => {
            await this.ledgerStorage.deleteByReference(refundCreditNoteId, 'RefundCreditNote', trx);
        };
    }
    getRefundCreditGLEntries(refundCreditNote, ARAccountId) {
        const receivableEntry = this.getRefundCreditGLReceivableEntry(refundCreditNote, ARAccountId);
        const withdrawalEntry = this.getRefundCreditGLWithdrawalEntry(refundCreditNote);
        return [receivableEntry, withdrawalEntry];
    }
};
exports.RefundCreditNoteGLEntries = RefundCreditNoteGLEntries;
exports.RefundCreditNoteGLEntries = RefundCreditNoteGLEntries = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(3, (0, common_1.Inject)(RefundCreditNote_1.RefundCreditNote.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService,
        Account_repository_1.AccountRepository, Function, Function])
], RefundCreditNoteGLEntries);
//# sourceMappingURL=RefundCreditNoteGLEntries.js.map