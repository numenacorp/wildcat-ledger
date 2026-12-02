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
exports.InvoiceGLEntriesSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const InvoiceGLEntries_1 = require("../ledger/InvoiceGLEntries");
const events_1 = require("../../../common/events/events");
let InvoiceGLEntriesSubscriber = class InvoiceGLEntriesSubscriber {
    constructor(saleInvoiceGLEntries) {
        this.saleInvoiceGLEntries = saleInvoiceGLEntries;
    }
    async handleWriteJournalEntriesOnInvoiceCreated({ saleInvoiceId, saleInvoice, trx, }) {
        if (!saleInvoice.deliveredAt)
            return null;
        await this.saleInvoiceGLEntries.writeInvoiceGLEntries(saleInvoiceId, trx);
    }
    async handleRewriteJournalEntriesOnceInvoiceEdit({ saleInvoice, trx, }) {
        if (!saleInvoice.deliveredAt)
            return null;
        await this.saleInvoiceGLEntries.rewritesInvoiceGLEntries(saleInvoice.id, trx);
    }
    async handleRevertingInvoiceJournalEntriesOnDelete({ saleInvoiceId, trx, }) {
        await this.saleInvoiceGLEntries.revertInvoiceGLEntries(saleInvoiceId, trx);
    }
};
exports.InvoiceGLEntriesSubscriber = InvoiceGLEntriesSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onCreated),
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onDelivered),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InvoiceGLEntriesSubscriber.prototype, "handleWriteJournalEntriesOnInvoiceCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InvoiceGLEntriesSubscriber.prototype, "handleRewriteJournalEntriesOnceInvoiceEdit", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InvoiceGLEntriesSubscriber.prototype, "handleRevertingInvoiceJournalEntriesOnDelete", null);
exports.InvoiceGLEntriesSubscriber = InvoiceGLEntriesSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InvoiceGLEntries_1.SaleInvoiceGLEntries])
], InvoiceGLEntriesSubscriber);
//# sourceMappingURL=InvoiceGLEntriesSubscriber.js.map