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
exports.InventoryTransactionsService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const InventoryCostLotTracker_1 = require("../models/InventoryCostLotTracker");
const InventoryTransaction_1 = require("../models/InventoryTransaction");
const events_1 = require("../../../common/events/events");
const utils_1 = require("../utils");
const InventoryStockGuard_service_1 = require("./InventoryStockGuard.service");
let InventoryTransactionsService = class InventoryTransactionsService {
    constructor(eventEmitter, inventoryTransactionModel, inventoryCostLotTracker, stockGuard) {
        this.eventEmitter = eventEmitter;
        this.inventoryTransactionModel = inventoryTransactionModel;
        this.inventoryCostLotTracker = inventoryCostLotTracker;
        this.stockGuard = stockGuard;
    }
    async recordInventoryTransactions(transactions, override = false, trx) {
        await this.stockGuard.assertSufficientStock(transactions, override, trx);
        const bulkInsertOpers = [];
        transactions.forEach((transaction) => {
            const oper = this.recordInventoryTransaction(transaction, override, trx);
            bulkInsertOpers.push(oper);
        });
        const inventoryTransactions = await Promise.all(bulkInsertOpers);
        await this.eventEmitter.emitAsync(events_1.events.inventory.onInventoryTransactionsCreated, {
            inventoryTransactions,
            trx,
        });
    }
    async recordInventoryTransaction(inventoryEntry, deleteOld = false, trx) {
        if (deleteOld) {
            await this.deleteInventoryTransactions(inventoryEntry.transactionId, inventoryEntry.transactionType, trx, false);
        }
        return this.inventoryTransactionModel()
            .query(trx)
            .insertGraph({
            ...inventoryEntry,
        });
    }
    async recordInventoryTransactionsFromItemsEntries(transaction, override = false, trx) {
        if (transaction.entries.length <= 0) {
            if (override) {
                await this.deleteInventoryTransactions(transaction.transactionId, transaction.transactionType, trx);
            }
            return;
        }
        const inventoryTranscations = (0, utils_1.transformItemEntriesToInventory)(transaction);
        await this.recordInventoryTransactions(inventoryTranscations, override, trx);
    }
    async deleteInventoryTransactions(transactionId, transactionType, trx, validateStock = true) {
        let oldInventoryTransactionsQuery = this.inventoryTransactionModel()
            .query(trx)
            .where({ transactionId, transactionType });
        if (trx) {
            oldInventoryTransactionsQuery = oldInventoryTransactionsQuery.forUpdate();
        }
        const oldInventoryTransactions = await oldInventoryTransactionsQuery;
        if (validateStock) {
            await this.stockGuard.assertSufficientStockForDeletion(oldInventoryTransactions, trx);
        }
        await this.inventoryTransactionModel()
            .query(trx)
            .where({ transactionType, transactionId })
            .delete();
        await this.eventEmitter.emitAsync(events_1.events.inventory.onInventoryTransactionsDeleted, {
            oldInventoryTransactions,
            transactionId,
            transactionType,
            trx,
        });
        return { oldInventoryTransactions };
    }
    async recordInventoryCostLotTransaction(inventoryLotEntry) {
        return this.inventoryCostLotTracker()
            .query()
            .insert({
            ...inventoryLotEntry,
        });
    }
};
exports.InventoryTransactionsService = InventoryTransactionsService;
exports.InventoryTransactionsService = InventoryTransactionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(InventoryTransaction_1.InventoryTransaction.name)),
    __param(2, (0, common_1.Inject)(InventoryCostLotTracker_1.InventoryCostLotTracker.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2, Function, Function, InventoryStockGuard_service_1.InventoryStockGuard])
], InventoryTransactionsService);
//# sourceMappingURL=InventoryTransactions.service.js.map