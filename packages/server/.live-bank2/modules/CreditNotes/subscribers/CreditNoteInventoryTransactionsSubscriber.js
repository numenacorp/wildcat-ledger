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
exports.CreditNoteInventoryTransactionsSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const CreditNotesInventoryTransactions_1 = require("../commands/CreditNotesInventoryTransactions");
let CreditNoteInventoryTransactionsSubscriber = class CreditNoteInventoryTransactionsSubscriber {
    constructor(inventoryTransactions) {
        this.inventoryTransactions = inventoryTransactions;
    }
    async writeInventoryTranscationsOnceCreated({ creditNote, trx, }) {
        if (!creditNote.isOpen)
            return;
        await this.inventoryTransactions.createInventoryTransactions(creditNote, trx);
    }
    async rewriteInventoryTransactionsOnceEdited({ creditNote, trx, }) {
        if (!creditNote.isOpen)
            return;
        await this.inventoryTransactions.editInventoryTransactions(creditNote.id, creditNote, trx);
    }
    async revertInventoryTransactionsOnceDeleted({ oldCreditNote, trx, }) {
        if (!oldCreditNote.isOpen)
            return;
        await this.inventoryTransactions.deleteInventoryTransactions(oldCreditNote.id, trx);
    }
};
exports.CreditNoteInventoryTransactionsSubscriber = CreditNoteInventoryTransactionsSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onCreated),
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onOpened),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CreditNoteInventoryTransactionsSubscriber.prototype, "writeInventoryTranscationsOnceCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CreditNoteInventoryTransactionsSubscriber.prototype, "rewriteInventoryTransactionsOnceEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CreditNoteInventoryTransactionsSubscriber.prototype, "revertInventoryTransactionsOnceDeleted", null);
exports.CreditNoteInventoryTransactionsSubscriber = CreditNoteInventoryTransactionsSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [CreditNotesInventoryTransactions_1.CreditNoteInventoryTransactions])
], CreditNoteInventoryTransactionsSubscriber);
//# sourceMappingURL=CreditNoteInventoryTransactionsSubscriber.js.map