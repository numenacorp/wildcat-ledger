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
exports.BillPaymentBillSyncSubscriber = void 0;
const BillPaymentBillSync_service_1 = require("../commands/BillPaymentBillSync.service");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let BillPaymentBillSyncSubscriber = class BillPaymentBillSyncSubscriber {
    constructor(billPaymentBillSync) {
        this.billPaymentBillSync = billPaymentBillSync;
    }
    async handleBillIncrementPaymentOnceCreated({ billPayment, trx, }) {
        const entries = billPayment.entries || [];
        await this.billPaymentBillSync.saveChangeBillsPaymentAmount(entries.map((entry) => ({
            billId: entry.billId,
            paymentAmount: entry.paymentAmount,
        })), null, trx);
    }
    async handleBillIncrementPaymentOnceEdited({ billPayment, oldBillPayment, trx, }) {
        const entries = billPayment.entries || [];
        const oldEntries = oldBillPayment?.entries || null;
        await this.billPaymentBillSync.saveChangeBillsPaymentAmount(entries.map((entry) => ({
            billId: entry.billId,
            paymentAmount: entry.paymentAmount,
        })), oldEntries, trx);
    }
    async handleBillDecrementPaymentAmount({ oldBillPayment, trx, }) {
        const oldEntries = oldBillPayment.entries || [];
        await this.billPaymentBillSync.saveChangeBillsPaymentAmount(oldEntries.map((entry) => ({
            billId: entry.billId,
            paymentAmount: 0,
        })), oldEntries, trx);
    }
};
exports.BillPaymentBillSyncSubscriber = BillPaymentBillSyncSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillPaymentBillSyncSubscriber.prototype, "handleBillIncrementPaymentOnceCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillPaymentBillSyncSubscriber.prototype, "handleBillIncrementPaymentOnceEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.billPayment.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillPaymentBillSyncSubscriber.prototype, "handleBillDecrementPaymentAmount", null);
exports.BillPaymentBillSyncSubscriber = BillPaymentBillSyncSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [BillPaymentBillSync_service_1.BillPaymentBillSync])
], BillPaymentBillSyncSubscriber);
//# sourceMappingURL=BillPaymentBillSyncSubscriber.js.map