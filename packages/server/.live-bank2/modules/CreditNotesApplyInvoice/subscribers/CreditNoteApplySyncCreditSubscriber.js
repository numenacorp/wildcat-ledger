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
exports.CreditNoteApplySyncCreditSubscriber = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const CreditNoteApplySyncCredit_service_1 = require("../commands/CreditNoteApplySyncCredit.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let CreditNoteApplySyncCreditSubscriber = class CreditNoteApplySyncCreditSubscriber {
    constructor(syncInvoicedAmountWithCredit) {
        this.syncInvoicedAmountWithCredit = syncInvoicedAmountWithCredit;
    }
    async incrementCreditedAmountOnceApplyToInvoicesCreated({ trx, creditNote, creditNoteAppliedInvoices, }) {
        const totalCredited = (0, lodash_1.sumBy)(creditNoteAppliedInvoices, 'amount');
        await this.syncInvoicedAmountWithCredit.incrementCreditNoteInvoicedAmount(creditNote.id, totalCredited, trx);
    }
    async decrementCreditedAmountOnceApplyToInvoicesDeleted({ creditNote, creditNoteAppliedToInvoice, trx, }) {
        await this.syncInvoicedAmountWithCredit.decrementCreditNoteInvoicedAmount(creditNote.id, creditNoteAppliedToInvoice.amount, trx);
    }
};
exports.CreditNoteApplySyncCreditSubscriber = CreditNoteApplySyncCreditSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onApplyToInvoicesCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CreditNoteApplySyncCreditSubscriber.prototype, "incrementCreditedAmountOnceApplyToInvoicesCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onApplyToInvoicesDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CreditNoteApplySyncCreditSubscriber.prototype, "decrementCreditedAmountOnceApplyToInvoicesDeleted", null);
exports.CreditNoteApplySyncCreditSubscriber = CreditNoteApplySyncCreditSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreditNoteApplySyncCredit_service_1.CreditNoteApplySyncCredit])
], CreditNoteApplySyncCreditSubscriber);
//# sourceMappingURL=CreditNoteApplySyncCreditSubscriber.js.map