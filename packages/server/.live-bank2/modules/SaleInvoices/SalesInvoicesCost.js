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
exports.SaleInvoicesCost = void 0;
const async_mutex_1 = require("async-mutex");
const moment = require("moment");
const common_1 = require("@nestjs/common");
const UnitOfWork_service_1 = require("../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../common/events/events");
const InventoryComputeCost_service_1 = require("../InventoryCost/commands/InventoryComputeCost.service");
let SaleInvoicesCost = class SaleInvoicesCost {
    constructor(inventoryService, uow, eventPublisher) {
        this.inventoryService = inventoryService;
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.writeCostLotsGLEntries = async (startingDate) => {
            await this.uow.withTransaction(async (trx) => {
                await this.eventPublisher.emitAsync(events_1.events.inventory.onCostLotsGLEntriesBeforeWrite, {
                    startingDate,
                    trx,
                });
                await this.eventPublisher.emitAsync(events_1.events.inventory.onCostLotsGLEntriesWrite, {
                    startingDate,
                    trx,
                });
            });
            await this.eventPublisher.emitAsync(events_1.events.inventory.onInventoryCostEntriesWritten, {});
        };
    }
    async scheduleComputeCostByItemsIds(inventoryItemsIds, startingDate) {
        const mutex = new async_mutex_1.Mutex();
        const asyncOpers = inventoryItemsIds.map(async (inventoryItemId) => {
            const release = await mutex.acquire();
            try {
                await this.inventoryService.scheduleComputeItemCost(inventoryItemId, startingDate);
            }
            finally {
                release();
            }
        });
        await Promise.all(asyncOpers);
    }
    getMaxDateInventoryTransactions(inventoryTransactions) {
        const reduced = inventoryTransactions.reduce((acc, transaction) => {
            const existing = acc[transaction.itemId];
            if (!existing || moment(existing.date).isBefore(transaction.date)) {
                return {
                    ...acc,
                    [transaction.itemId]: {
                        ...transaction,
                    },
                };
            }
            return acc;
        }, {});
        return Object.values(reduced);
    }
    async computeItemsCostByInventoryTransactions(inventoryTransactions) {
        const mutex = new async_mutex_1.Mutex();
        const reducedTransactions = this.getMaxDateInventoryTransactions(inventoryTransactions);
        const asyncOpers = reducedTransactions.map(async (transaction) => {
            const release = await mutex.acquire();
            try {
                await this.inventoryService.scheduleComputeItemCost(transaction.itemId, transaction.date);
            }
            finally {
                release();
            }
        });
        await Promise.all([...asyncOpers]);
    }
    scheduleWriteJournalEntries(_startingDate) {
    }
};
exports.SaleInvoicesCost = SaleInvoicesCost;
exports.SaleInvoicesCost = SaleInvoicesCost = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventoryComputeCost_service_1.InventoryComputeCostService,
        UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2])
], SaleInvoicesCost);
//# sourceMappingURL=SalesInvoicesCost.js.map