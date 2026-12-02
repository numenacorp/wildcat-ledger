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
exports.SalesTransactionLockingGuardSubscriber = void 0;
const events_1 = require("../../../common/events/events");
const SalesTransactionLockingGuard_1 = require("../guards/SalesTransactionLockingGuard");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
let SalesTransactionLockingGuardSubscriber = class SalesTransactionLockingGuardSubscriber {
    constructor(salesLockingGuard) {
        this.salesLockingGuard = salesLockingGuard;
    }
    async transactionLockingGuardOnInvoiceCreating({ saleInvoiceDTO, }) {
        if (!saleInvoiceDTO.delivered)
            return;
        await this.salesLockingGuard.transactionLockingGuard(saleInvoiceDTO.invoiceDate);
    }
    async transactionLockingGuardOnInvoiceEditing({ oldSaleInvoice, saleInvoiceDTO, }) {
        if (!oldSaleInvoice.isDelivered && !saleInvoiceDTO.delivered)
            return;
        await this.salesLockingGuard.transactionLockingGuard(oldSaleInvoice.invoiceDate);
        await this.salesLockingGuard.transactionLockingGuard(saleInvoiceDTO.invoiceDate);
    }
    async transactionLockingGuardOnInvoiceDeleting({ oldSaleInvoice, }) {
        if (!oldSaleInvoice.isDelivered)
            return;
        await this.salesLockingGuard.transactionLockingGuard(oldSaleInvoice.invoiceDate);
    }
    async transactionLockinGuardOnInvoiceWritingoff({ saleInvoice, }) {
        await this.salesLockingGuard.transactionLockingGuard(saleInvoice.invoiceDate);
    }
    async transactionLockinGuardOnInvoiceWritingoffCanceling({ saleInvoice, }) {
        await this.salesLockingGuard.transactionLockingGuard(saleInvoice.invoiceDate);
    }
    async transactionLockingGuardOnReceiptCreating({ saleReceiptDTO, }) {
        if (!saleReceiptDTO.closed)
            return;
        await this.salesLockingGuard.transactionLockingGuard(saleReceiptDTO.receiptDate);
    }
    async transactionLockingGuardOnReceiptDeleting({ oldSaleReceipt, }) {
        if (!oldSaleReceipt.isClosed)
            return;
        await this.salesLockingGuard.transactionLockingGuard(oldSaleReceipt.receiptDate);
    }
    async transactionLockingGuardOnReceiptEditing({ oldSaleReceipt, saleReceiptDTO, }) {
        await this.salesLockingGuard.transactionLockingGuard(oldSaleReceipt.receiptDate);
        await this.salesLockingGuard.transactionLockingGuard(saleReceiptDTO.receiptDate);
    }
    async transactionLockingGuardOnReceiptClosing({ oldSaleReceipt, }) {
        await this.salesLockingGuard.transactionLockingGuard(oldSaleReceipt.receiptDate);
    }
    async transactionLockingGuardOnCreditDeleting({ oldCreditNote, }) {
        if (!oldCreditNote.isPublished)
            return;
        await this.salesLockingGuard.transactionLockingGuard(oldCreditNote.creditNoteDate);
    }
    async transactionLockingGuardOnCreditCreating({ creditNoteDTO, }) {
        if (!creditNoteDTO.open)
            return;
        await this.salesLockingGuard.transactionLockingGuard(creditNoteDTO.creditNoteDate);
    }
    async transactionLockingGuardOnCreditEditing({ creditNoteEditDTO, oldCreditNote, }) {
        if (!creditNoteEditDTO.open && !oldCreditNote.isPublished)
            return;
        await this.salesLockingGuard.transactionLockingGuard(oldCreditNote.creditNoteDate);
        await this.salesLockingGuard.transactionLockingGuard(creditNoteEditDTO.creditNoteDate);
    }
    async transactionLockingGuardOnCreditRefundDeleteing({ oldRefundCredit, }) {
        await this.salesLockingGuard.transactionLockingGuard(oldRefundCredit.date);
    }
    async transactionLockingGuardOnCreditRefundCreating({ newCreditNoteDTO, }) {
        await this.salesLockingGuard.transactionLockingGuard(newCreditNoteDTO.date);
    }
    async transactionLockingGuardOnEstimateCreating({ estimateDTO, }) {
        if (!estimateDTO.delivered)
            return;
        await this.salesLockingGuard.transactionLockingGuard(estimateDTO.estimateDate);
    }
    async transactionLockingGuardOnEstimateDeleting({ oldSaleEstimate, }) {
        if (!oldSaleEstimate.isDelivered)
            return;
        await this.salesLockingGuard.transactionLockingGuard(oldSaleEstimate.estimateDate);
    }
    async transactionLockingGuardOnEstimateEditing({ oldSaleEstimate, estimateDTO, }) {
        if (!estimateDTO.delivered && !oldSaleEstimate.isDelivered)
            return;
        await this.salesLockingGuard.transactionLockingGuard(oldSaleEstimate.estimateDate);
        await this.salesLockingGuard.transactionLockingGuard(estimateDTO.estimateDate);
    }
    async transactionLockingGuardOnPaymentEditing({ oldPaymentReceive, paymentReceiveDTO, }) {
        await this.salesLockingGuard.transactionLockingGuard(oldPaymentReceive.paymentDate);
        await this.salesLockingGuard.transactionLockingGuard(paymentReceiveDTO.paymentDate);
    }
    async transactionLockingGuardOnPaymentCreating({ paymentReceiveDTO, }) {
        await this.salesLockingGuard.transactionLockingGuard(paymentReceiveDTO.paymentDate);
    }
    async transactionLockingGuardPaymentDeleting({ oldPaymentReceive, }) {
        await this.salesLockingGuard.transactionLockingGuard(oldPaymentReceive.paymentDate);
    }
};
exports.SalesTransactionLockingGuardSubscriber = SalesTransactionLockingGuardSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onCreating, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnInvoiceCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onEditing, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnInvoiceEditing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onDelete, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnInvoiceDeleting", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onWriteoff, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockinGuardOnInvoiceWritingoff", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onWrittenoffCancel, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockinGuardOnInvoiceWritingoffCanceling", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onCreating, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnReceiptCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onDeleting, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnReceiptDeleting", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onEditing, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnReceiptEditing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onClosing, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnReceiptClosing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onDeleting, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnCreditDeleting", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onCreating, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnCreditCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onEditing, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnCreditEditing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onRefundDeleting, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnCreditRefundDeleteing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.creditNote.onRefundCreating, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnCreditRefundCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onCreating, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnEstimateCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onDeleting, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnEstimateDeleting", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleEstimate.onEditing, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnEstimateEditing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onEditing, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnPaymentEditing", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onCreating, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardOnPaymentCreating", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onDeleting, { suppressErrors: false }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SalesTransactionLockingGuardSubscriber.prototype, "transactionLockingGuardPaymentDeleting", null);
exports.SalesTransactionLockingGuardSubscriber = SalesTransactionLockingGuardSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [SalesTransactionLockingGuard_1.SalesTransactionLockingGuard])
], SalesTransactionLockingGuardSubscriber);
//# sourceMappingURL=SalesTransactionLockingGuardSubscriber.js.map