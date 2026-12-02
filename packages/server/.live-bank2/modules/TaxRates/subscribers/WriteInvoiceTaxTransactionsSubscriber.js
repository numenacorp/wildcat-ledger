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
exports.WriteInvoiceTaxTransactionsSubscriber = void 0;
const event_emitter_1 = require("@nestjs/event-emitter");
const WriteTaxTransactionsItemEntries_1 = require("../WriteTaxTransactionsItemEntries");
const events_1 = require("../../../common/events/events");
const common_1 = require("@nestjs/common");
let WriteInvoiceTaxTransactionsSubscriber = class WriteInvoiceTaxTransactionsSubscriber {
    constructor(writeTaxTransactions) {
        this.writeTaxTransactions = writeTaxTransactions;
    }
    async writeInvoiceTaxTransactionsOnCreated({ saleInvoice, trx, }) {
        await this.writeTaxTransactions.writeTaxTransactionsFromItemEntries(saleInvoice.entries, trx);
    }
    async rewriteInvoiceTaxTransactionsOnEdited({ saleInvoice, trx, }) {
        await this.writeTaxTransactions.rewriteTaxRateTransactionsFromItemEntries(saleInvoice.entries, 'SaleInvoice', saleInvoice.id, trx);
    }
    async removeInvoiceTaxTransactionsOnDeleted({ oldSaleInvoice, trx, }) {
        await this.writeTaxTransactions.removeTaxTransactionsFromItemEntries(oldSaleInvoice.id, 'SaleInvoice', trx);
    }
};
exports.WriteInvoiceTaxTransactionsSubscriber = WriteInvoiceTaxTransactionsSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WriteInvoiceTaxTransactionsSubscriber.prototype, "writeInvoiceTaxTransactionsOnCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WriteInvoiceTaxTransactionsSubscriber.prototype, "rewriteInvoiceTaxTransactionsOnEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleInvoice.onDelete),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WriteInvoiceTaxTransactionsSubscriber.prototype, "removeInvoiceTaxTransactionsOnDeleted", null);
exports.WriteInvoiceTaxTransactionsSubscriber = WriteInvoiceTaxTransactionsSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [WriteTaxTransactionsItemEntries_1.WriteTaxTransactionsItemEntries])
], WriteInvoiceTaxTransactionsSubscriber);
//# sourceMappingURL=WriteInvoiceTaxTransactionsSubscriber.js.map