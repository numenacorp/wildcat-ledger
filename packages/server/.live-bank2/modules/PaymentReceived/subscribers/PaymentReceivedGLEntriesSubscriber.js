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
exports.PaymentReceivedGLEntriesSubscriber = void 0;
const common_1 = require("@nestjs/common");
const PaymentReceivedGLEntries_1 = require("../commands/PaymentReceivedGLEntries");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let PaymentReceivedGLEntriesSubscriber = class PaymentReceivedGLEntriesSubscriber {
    constructor(paymentReceivedGLEntries) {
        this.paymentReceivedGLEntries = paymentReceivedGLEntries;
    }
    async handleWriteJournalEntriesOnceCreated({ paymentReceiveId, trx, }) {
        await this.paymentReceivedGLEntries.writePaymentGLEntries(paymentReceiveId, trx);
    }
    async handleOverwriteJournalEntriesOnceEdited({ paymentReceive, trx, }) {
        await this.paymentReceivedGLEntries.rewritePaymentGLEntries(paymentReceive.id, trx);
    }
    async handleRevertJournalEntriesOnceDeleted({ paymentReceiveId, trx, }) {
        await this.paymentReceivedGLEntries.revertPaymentGLEntries(paymentReceiveId, trx);
    }
};
exports.PaymentReceivedGLEntriesSubscriber = PaymentReceivedGLEntriesSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PaymentReceivedGLEntriesSubscriber.prototype, "handleWriteJournalEntriesOnceCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PaymentReceivedGLEntriesSubscriber.prototype, "handleOverwriteJournalEntriesOnceEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.paymentReceive.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PaymentReceivedGLEntriesSubscriber.prototype, "handleRevertJournalEntriesOnceDeleted", null);
exports.PaymentReceivedGLEntriesSubscriber = PaymentReceivedGLEntriesSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [PaymentReceivedGLEntries_1.PaymentReceivedGLEntries])
], PaymentReceivedGLEntriesSubscriber);
//# sourceMappingURL=PaymentReceivedGLEntriesSubscriber.js.map