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
exports.WarehouseTransferInventoryTransactionsSubscriber = void 0;
const WarehouseTransferWriteInventoryTransactions_1 = require("../commands/WarehouseTransferWriteInventoryTransactions");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const common_1 = require("@nestjs/common");
let WarehouseTransferInventoryTransactionsSubscriber = class WarehouseTransferInventoryTransactionsSubscriber {
    constructor(warehouseTransferInventoryTransactions) {
        this.warehouseTransferInventoryTransactions = warehouseTransferInventoryTransactions;
    }
    async writeInventoryTransactionsOnWarehouseTransferCreated({ warehouseTransfer, trx, }) {
        if (!warehouseTransfer.isInitiated)
            return;
        if (warehouseTransfer.isInitiated && warehouseTransfer.isTransferred) {
            await this.warehouseTransferInventoryTransactions.writeAllInventoryTransactions(warehouseTransfer, false, trx);
        }
        else if (warehouseTransfer.isInitiated) {
            await this.warehouseTransferInventoryTransactions.writeInitiateInventoryTransactions(warehouseTransfer, false, trx);
        }
    }
    async rewriteInventoryTransactionsOnWarehouseTransferEdited({ warehouseTransfer, trx, }) {
        if (!warehouseTransfer.isInitiated)
            return;
        if (warehouseTransfer.isInitiated && warehouseTransfer.isTransferred) {
            await this.warehouseTransferInventoryTransactions.writeAllInventoryTransactions(warehouseTransfer, true, trx);
        }
        else if (warehouseTransfer.isInitiated) {
            await this.warehouseTransferInventoryTransactions.writeInitiateInventoryTransactions(warehouseTransfer, true, trx);
        }
    }
    async revertInventoryTransactionsOnWarehouseTransferDeleted({ oldWarehouseTransfer, trx, }) {
        await this.warehouseTransferInventoryTransactions.revertInventoryTransactions(oldWarehouseTransfer.id, trx);
    }
    async writeInventoryTransactionsOnTransferInitiated({ trx, warehouseTransfer, }) {
        await this.warehouseTransferInventoryTransactions.writeInitiateInventoryTransactions(warehouseTransfer, false, trx);
    }
    async writeInventoryTransactionsOnTransferred({ trx, warehouseTransfer, }) {
        await this.warehouseTransferInventoryTransactions.writeTransferredInventoryTransactions(warehouseTransfer, false, trx);
    }
};
exports.WarehouseTransferInventoryTransactionsSubscriber = WarehouseTransferInventoryTransactionsSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.warehouseTransfer.onCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WarehouseTransferInventoryTransactionsSubscriber.prototype, "writeInventoryTransactionsOnWarehouseTransferCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.warehouseTransfer.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WarehouseTransferInventoryTransactionsSubscriber.prototype, "rewriteInventoryTransactionsOnWarehouseTransferEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.warehouseTransfer.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WarehouseTransferInventoryTransactionsSubscriber.prototype, "revertInventoryTransactionsOnWarehouseTransferDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.warehouseTransfer.onInitiated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WarehouseTransferInventoryTransactionsSubscriber.prototype, "writeInventoryTransactionsOnTransferInitiated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.warehouseTransfer.onTransferred),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WarehouseTransferInventoryTransactionsSubscriber.prototype, "writeInventoryTransactionsOnTransferred", null);
exports.WarehouseTransferInventoryTransactionsSubscriber = WarehouseTransferInventoryTransactionsSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [WarehouseTransferWriteInventoryTransactions_1.WarehouseTransferInventoryTransactions])
], WarehouseTransferInventoryTransactionsSubscriber);
//# sourceMappingURL=WarehouseTransferInventoryTransactionsSubscriber.js.map