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
exports.SaleReceiptGLEntriesSubscriber = void 0;
const common_1 = require("@nestjs/common");
const SaleReceiptGLEntries_1 = require("../ledger/SaleReceiptGLEntries");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let SaleReceiptGLEntriesSubscriber = class SaleReceiptGLEntriesSubscriber {
    constructor(saleReceiptGLEntries) {
        this.saleReceiptGLEntries = saleReceiptGLEntries;
    }
    async handleWriteReceiptIncomeJournalEntrieOnCreate({ saleReceiptId, saleReceipt, trx, }) {
        if (!saleReceipt.closedAt)
            return null;
        await this.saleReceiptGLEntries.writeIncomeGLEntries(saleReceiptId, trx);
    }
    async handleRevertReceiptJournalEntriesOnDeleted({ saleReceiptId, trx, }) {
        await this.saleReceiptGLEntries.revertReceiptGLEntries(saleReceiptId, trx);
    }
    async handleWriteReceiptIncomeJournalEntrieOnEdited({ saleReceipt, trx, }) {
        if (!saleReceipt.closedAt)
            return null;
        await this.saleReceiptGLEntries.rewriteReceiptGLEntries(saleReceipt.id, trx);
    }
};
exports.SaleReceiptGLEntriesSubscriber = SaleReceiptGLEntriesSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onCreated),
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onClosed),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SaleReceiptGLEntriesSubscriber.prototype, "handleWriteReceiptIncomeJournalEntrieOnCreate", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SaleReceiptGLEntriesSubscriber.prototype, "handleRevertReceiptJournalEntriesOnDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.saleReceipt.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SaleReceiptGLEntriesSubscriber.prototype, "handleWriteReceiptIncomeJournalEntrieOnEdited", null);
exports.SaleReceiptGLEntriesSubscriber = SaleReceiptGLEntriesSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [SaleReceiptGLEntries_1.SaleReceiptGLEntries])
], SaleReceiptGLEntriesSubscriber);
//# sourceMappingURL=SaleReceiptGLEntriesSubscriber.js.map