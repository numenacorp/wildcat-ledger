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
exports.CreditNotesRefundsApplication = void 0;
const common_1 = require("@nestjs/common");
const CreateRefundCreditNote_service_1 = require("./commands/CreateRefundCreditNote.service");
const DeleteRefundCreditNote_service_1 = require("./commands/DeleteRefundCreditNote.service");
const RefundCreditNote_service_1 = require("./commands/RefundCreditNote.service");
const RefundSyncCreditNoteBalance_1 = require("./commands/RefundSyncCreditNoteBalance");
const GetCreditNoteRefunds_service_1 = require("./queries/GetCreditNoteRefunds.service");
const GetRefundCreditNoteTransaction_service_1 = require("./queries/GetRefundCreditNoteTransaction.service");
let CreditNotesRefundsApplication = class CreditNotesRefundsApplication {
    constructor(createRefundCreditNoteService, deleteRefundCreditNoteService, getCreditNoteRefundsService, getRefundCreditNoteTransactionService, refundCreditNoteService, refundSyncCreditNoteBalanceService) {
        this.createRefundCreditNoteService = createRefundCreditNoteService;
        this.deleteRefundCreditNoteService = deleteRefundCreditNoteService;
        this.getCreditNoteRefundsService = getCreditNoteRefundsService;
        this.getRefundCreditNoteTransactionService = getRefundCreditNoteTransactionService;
        this.refundCreditNoteService = refundCreditNoteService;
        this.refundSyncCreditNoteBalanceService = refundSyncCreditNoteBalanceService;
    }
    getCreditNoteRefunds(creditNoteId) {
        return this.getCreditNoteRefundsService.getCreditNoteRefunds(creditNoteId);
    }
    getRefundCreditNoteTransaction(refundCreditId) {
        return this.getRefundCreditNoteTransactionService.getRefundCreditTransaction(refundCreditId);
    }
    createRefundCreditNote(creditNoteId, creditNoteDTO) {
        return this.createRefundCreditNoteService.createCreditNoteRefund(creditNoteId, creditNoteDTO);
    }
    deleteRefundCreditNote(refundCreditId) {
        return this.deleteRefundCreditNoteService.deleteCreditNoteRefund(refundCreditId);
    }
};
exports.CreditNotesRefundsApplication = CreditNotesRefundsApplication;
exports.CreditNotesRefundsApplication = CreditNotesRefundsApplication = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreateRefundCreditNote_service_1.CreateRefundCreditNoteService,
        DeleteRefundCreditNote_service_1.DeleteRefundCreditNoteService,
        GetCreditNoteRefunds_service_1.GetCreditNoteRefundsService,
        GetRefundCreditNoteTransaction_service_1.GetRefundCreditNoteTransaction,
        RefundCreditNote_service_1.RefundCreditNoteService,
        RefundSyncCreditNoteBalance_1.RefundSyncCreditNoteBalanceService])
], CreditNotesRefundsApplication);
//# sourceMappingURL=CreditNotesRefundsApplication.service.js.map