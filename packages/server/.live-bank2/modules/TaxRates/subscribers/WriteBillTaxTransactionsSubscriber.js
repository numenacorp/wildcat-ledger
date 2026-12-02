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
exports.WriteBillTaxTransactionsSubscriber = void 0;
const WriteTaxTransactionsItemEntries_1 = require("../WriteTaxTransactionsItemEntries");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const common_1 = require("@nestjs/common");
let WriteBillTaxTransactionsSubscriber = class WriteBillTaxTransactionsSubscriber {
    constructor(writeTaxTransactions) {
        this.writeTaxTransactions = writeTaxTransactions;
    }
    async writeInvoiceTaxTransactionsOnCreated({ bill, trx, }) {
        await this.writeTaxTransactions.writeTaxTransactionsFromItemEntries(bill.entries, trx);
    }
    async rewriteInvoiceTaxTransactionsOnEdited({ bill, trx, }) {
        await this.writeTaxTransactions.rewriteTaxRateTransactionsFromItemEntries(bill.entries, 'Bill', bill.id, trx);
    }
    async removeInvoiceTaxTransactionsOnDeleted({ oldBill, trx, }) {
        await this.writeTaxTransactions.removeTaxTransactionsFromItemEntries(oldBill.id, 'Bill', trx);
    }
};
exports.WriteBillTaxTransactionsSubscriber = WriteBillTaxTransactionsSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WriteBillTaxTransactionsSubscriber.prototype, "writeInvoiceTaxTransactionsOnCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WriteBillTaxTransactionsSubscriber.prototype, "rewriteInvoiceTaxTransactionsOnEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WriteBillTaxTransactionsSubscriber.prototype, "removeInvoiceTaxTransactionsOnDeleted", null);
exports.WriteBillTaxTransactionsSubscriber = WriteBillTaxTransactionsSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)()),
    __metadata("design:paramtypes", [WriteTaxTransactionsItemEntries_1.WriteTaxTransactionsItemEntries])
], WriteBillTaxTransactionsSubscriber);
//# sourceMappingURL=WriteBillTaxTransactionsSubscriber.js.map