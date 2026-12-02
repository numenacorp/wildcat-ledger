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
exports.RefundSyncCreditNoteBalanceSubscriber = void 0;
const events_1 = require("../../../common/events/events");
const RefundSyncCreditNoteBalance_1 = require("../../CreditNoteRefunds/commands/RefundSyncCreditNoteBalance");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
let RefundSyncCreditNoteBalanceSubscriber = class RefundSyncCreditNoteBalanceSubscriber {
    constructor(refundSyncCreditBalance) {
        this.refundSyncCreditBalance = refundSyncCreditBalance;
    }
    async incrementRefundedAmountOnceRefundCreated({ trx, refundCreditNote, }) {
        await this.refundSyncCreditBalance.incrementCreditNoteRefundAmount(refundCreditNote.creditNoteId, refundCreditNote.amount, trx);
    }
    async decrementRefundedAmountOnceRefundDeleted({ trx, oldRefundCredit, }) {
        await this.refundSyncCreditBalance.decrementCreditNoteRefundAmount(oldRefundCredit.creditNoteId, oldRefundCredit.amount, trx);
    }
};
exports.RefundSyncCreditNoteBalanceSubscriber = RefundSyncCreditNoteBalanceSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onRefundCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], RefundSyncCreditNoteBalanceSubscriber.prototype, "incrementRefundedAmountOnceRefundCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onRefundDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], RefundSyncCreditNoteBalanceSubscriber.prototype, "decrementRefundedAmountOnceRefundDeleted", null);
exports.RefundSyncCreditNoteBalanceSubscriber = RefundSyncCreditNoteBalanceSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [RefundSyncCreditNoteBalance_1.RefundSyncCreditNoteBalanceService])
], RefundSyncCreditNoteBalanceSubscriber);
//# sourceMappingURL=RefundSyncCreditNoteBalanceSubscriber.js.map