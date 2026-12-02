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
exports.BillPaymentGLEntriesSubscriber = void 0;
const BillPaymentGLEntries_1 = require("../commands/BillPaymentGLEntries");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let BillPaymentGLEntriesSubscriber = class BillPaymentGLEntriesSubscriber {
    constructor(billPaymentGLEntries) {
        this.billPaymentGLEntries = billPaymentGLEntries;
    }
    async handleWriteJournalEntries({ billPayment, trx, }) {
        await this.billPaymentGLEntries.writePaymentGLEntries(billPayment.id, trx);
    }
    async handleRewriteJournalEntriesOncePaymentEdited({ billPayment, trx, }) {
        await this.billPaymentGLEntries.rewritePaymentGLEntries(billPayment.id, trx);
    }
    async handleRevertJournalEntries({ billPaymentId, trx, }) {
        await this.billPaymentGLEntries.revertPaymentGLEntries(billPaymentId, trx);
    }
};
exports.BillPaymentGLEntriesSubscriber = BillPaymentGLEntriesSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillPaymentGLEntriesSubscriber.prototype, "handleWriteJournalEntries", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillPaymentGLEntriesSubscriber.prototype, "handleRewriteJournalEntriesOncePaymentEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillPaymentGLEntriesSubscriber.prototype, "handleRevertJournalEntries", null);
exports.BillPaymentGLEntriesSubscriber = BillPaymentGLEntriesSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [BillPaymentGLEntries_1.BillPaymentGLEntries])
], BillPaymentGLEntriesSubscriber);
//# sourceMappingURL=BillPaymentGLEntriesSubscriber.js.map