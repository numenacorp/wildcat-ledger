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
exports.BillGLEntriesSubscriber = void 0;
const common_1 = require("@nestjs/common");
const BillsGLEntries_1 = require("../commands/BillsGLEntries");
const events_1 = require("../../../common/events/events");
const event_emitter_1 = require("@nestjs/event-emitter");
let BillGLEntriesSubscriber = class BillGLEntriesSubscriber {
    constructor(billGLEntries) {
        this.billGLEntries = billGLEntries;
    }
    async handlerWriteJournalEntriesOnCreate({ bill, trx, }) {
        if (!bill.openedAt)
            return null;
        await this.billGLEntries.writeBillGLEntries(bill.id, trx);
    }
    async handleOverwriteJournalEntriesOnEdit({ bill, trx, }) {
        if (!bill.openedAt)
            return null;
        await this.billGLEntries.rewriteBillGLEntries(bill.id, trx);
    }
    async handlerDeleteJournalEntries({ oldBill, trx, }) {
        await this.billGLEntries.revertBillGLEntries(oldBill.id, trx);
    }
};
exports.BillGLEntriesSubscriber = BillGLEntriesSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onCreated),
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onOpened),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillGLEntriesSubscriber.prototype, "handlerWriteJournalEntriesOnCreate", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillGLEntriesSubscriber.prototype, "handleOverwriteJournalEntriesOnEdit", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillGLEntriesSubscriber.prototype, "handlerDeleteJournalEntries", null);
exports.BillGLEntriesSubscriber = BillGLEntriesSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [BillsGLEntries_1.BillGLEntries])
], BillGLEntriesSubscriber);
//# sourceMappingURL=BillGLEntriesSubscriber.js.map