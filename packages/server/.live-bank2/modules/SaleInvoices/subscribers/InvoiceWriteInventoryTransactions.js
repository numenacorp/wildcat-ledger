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
exports.SaleInvoiceWriteInventoryTransactionsSubscriber = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const InvoiceInventoryTransactions_1 = require("../commands/inventory/InvoiceInventoryTransactions");
const events_1 = require("../../../common/events/events");
let SaleInvoiceWriteInventoryTransactionsSubscriber = class SaleInvoiceWriteInventoryTransactionsSubscriber {
    constructor(saleInvoiceInventory) {
        this.saleInvoiceInventory = saleInvoiceInventory;
    }
    async handleWritingInventoryTransactions({ saleInvoice, trx, }) {
        if (!saleInvoice.deliveredAt)
            return null;
        await this.saleInvoiceInventory.recordInventoryTranscactions(saleInvoice, true, trx);
    }
    async handleRewritingInventoryTransactions({ saleInvoice, trx, }) {
        if (!saleInvoice.deliveredAt)
            return null;
        await this.saleInvoiceInventory.recordInventoryTranscactions(saleInvoice, true, trx);
    }
    async handleDeletingInventoryTransactions({ saleInvoiceId, trx, }) {
        await this.saleInvoiceInventory.revertInventoryTransactions(saleInvoiceId, trx);
    }
};
exports.SaleInvoiceWriteInventoryTransactionsSubscriber = SaleInvoiceWriteInventoryTransactionsSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onCreated),
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onDelivered),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SaleInvoiceWriteInventoryTransactionsSubscriber.prototype, "handleWritingInventoryTransactions", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SaleInvoiceWriteInventoryTransactionsSubscriber.prototype, "handleRewritingInventoryTransactions", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SaleInvoiceWriteInventoryTransactionsSubscriber.prototype, "handleDeletingInventoryTransactions", null);
exports.SaleInvoiceWriteInventoryTransactionsSubscriber = SaleInvoiceWriteInventoryTransactionsSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InvoiceInventoryTransactions_1.InvoiceInventoryTransactions])
], SaleInvoiceWriteInventoryTransactionsSubscriber);
//# sourceMappingURL=InvoiceWriteInventoryTransactions.js.map