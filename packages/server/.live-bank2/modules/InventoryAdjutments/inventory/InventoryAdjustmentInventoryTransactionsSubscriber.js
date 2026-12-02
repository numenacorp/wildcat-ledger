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
exports.InventoryAdjustmentInventoryTransactionsSubscriber = void 0;
const common_1 = require("@nestjs/common");
const InventoryAdjustmentInventoryTransactions_1 = require("./InventoryAdjustmentInventoryTransactions");
const events_1 = require("../../../common/events/events");
const event_emitter_1 = require("@nestjs/event-emitter");
let InventoryAdjustmentInventoryTransactionsSubscriber = class InventoryAdjustmentInventoryTransactionsSubscriber {
    constructor(inventoryTransactions) {
        this.inventoryTransactions = inventoryTransactions;
    }
    async handleWriteInventoryTransactionsOncePublished({ inventoryAdjustment, trx, }) {
        await this.inventoryTransactions.writeInventoryTransactions(inventoryAdjustment, false, trx);
    }
    async handleRewriteInventoryTransactionsOnceEdited({ inventoryAdjustment, trx, }) {
        await this.inventoryTransactions.writeInventoryTransactions(inventoryAdjustment, true, trx);
    }
    async handleRevertInventoryTransactionsOnceDeleted({ inventoryAdjustmentId, oldInventoryAdjustment, trx, }) {
        if (!oldInventoryAdjustment.isPublished) {
            return;
        }
        await this.inventoryTransactions.revertInventoryTransactions(inventoryAdjustmentId, trx);
    }
};
exports.InventoryAdjustmentInventoryTransactionsSubscriber = InventoryAdjustmentInventoryTransactionsSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventoryAdjustment.onQuickCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InventoryAdjustmentInventoryTransactionsSubscriber.prototype, "handleWriteInventoryTransactionsOncePublished", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventoryAdjustment.onEdited),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InventoryAdjustmentInventoryTransactionsSubscriber.prototype, "handleRewriteInventoryTransactionsOnceEdited", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventoryAdjustment.onDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InventoryAdjustmentInventoryTransactionsSubscriber.prototype, "handleRevertInventoryTransactionsOnceDeleted", null);
exports.InventoryAdjustmentInventoryTransactionsSubscriber = InventoryAdjustmentInventoryTransactionsSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventoryAdjustmentInventoryTransactions_1.InventoryAdjustmentInventoryTransactions])
], InventoryAdjustmentInventoryTransactionsSubscriber);
//# sourceMappingURL=InventoryAdjustmentInventoryTransactionsSubscriber.js.map