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
exports.BillWriteInventoryTransactionsSubscriber = void 0;
const common_1 = require("@nestjs/common");
const BillInventoryTransactions_1 = require("../commands/BillInventoryTransactions");
const events_1 = require("../../../common/events/events");
const event_emitter_1 = require("@nestjs/event-emitter");
let BillWriteInventoryTransactionsSubscriber = class BillWriteInventoryTransactionsSubscriber {
    constructor(billsInventory) {
        this.billsInventory = billsInventory;
    }
    async handleWritingInventoryTransactions({ bill, trx, }) {
        if (!bill.openedAt)
            return null;
        await this.billsInventory.recordInventoryTransactions(bill.id, false, trx);
    }
    async handleOverwritingInventoryTransactions({ bill, trx, }) {
        if (!bill.openedAt)
            return null;
        await this.billsInventory.recordInventoryTransactions(bill.id, true, trx);
    }
    async handleRevertInventoryTransactions({ billId, trx, }) {
        await this.billsInventory.revertInventoryTransactions(billId, trx);
    }
};
exports.BillWriteInventoryTransactionsSubscriber = BillWriteInventoryTransactionsSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onCreated),
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onOpened),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillWriteInventoryTransactionsSubscriber.prototype, "handleWritingInventoryTransactions", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillWriteInventoryTransactionsSubscriber.prototype, "handleOverwritingInventoryTransactions", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.bill.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BillWriteInventoryTransactionsSubscriber.prototype, "handleRevertInventoryTransactions", null);
exports.BillWriteInventoryTransactionsSubscriber = BillWriteInventoryTransactionsSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [BillInventoryTransactions_1.BillInventoryTransactions])
], BillWriteInventoryTransactionsSubscriber);
//# sourceMappingURL=BillWriteInventoryTransactionsSubscriber.js.map