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
exports.InventoryCostSubscriber = void 0;
const lodash_1 = require("lodash");
const event_emitter_1 = require("@nestjs/event-emitter");
const ImportALS_1 = require("../../Import/ImportALS");
const InventoryItemsQuantitySync_service_1 = require("../commands/InventoryItemsQuantitySync.service");
const SalesInvoicesCost_1 = require("../../SaleInvoices/SalesInvoicesCost");
const events_1 = require("../../../common/events/events");
const TransactionsHooks_1 = require("../../Tenancy/TenancyDB/TransactionsHooks");
const common_1 = require("@nestjs/common");
const InventoryComputeCost_service_1 = require("../commands/InventoryComputeCost.service");
let InventoryCostSubscriber = class InventoryCostSubscriber {
    constructor(saleInvoicesCost, itemsQuantitySync, inventoryService, importAls) {
        this.saleInvoicesCost = saleInvoicesCost;
        this.itemsQuantitySync = itemsQuantitySync;
        this.inventoryService = inventoryService;
        this.importAls = importAls;
    }
    async syncItemsQuantityOnceInventoryTransactionsCreated({ inventoryTransactions, trx, }) {
        const itemsQuantityChanges = this.itemsQuantitySync.getItemsQuantityChanges(inventoryTransactions);
        await this.itemsQuantitySync.changeItemsQuantity(itemsQuantityChanges, trx);
    }
    async handleScheduleItemsCostOnInventoryTransactionsCreated({ inventoryTransactions, }) {
        const inImportPreviewScope = this.importAls.isImportPreview;
        if (inImportPreviewScope)
            return;
        await this.saleInvoicesCost.computeItemsCostByInventoryTransactions(inventoryTransactions);
    }
    async markGlobalSettingsComputeItems({}) {
        await this.inventoryService.markItemsCostComputeRunning(true);
    }
    async markGlobalSettingsComputeItemsCompeted({}) {
        await this.inventoryService.markItemsCostComputeRunning(false);
    }
    async onComputeItemCostJobFinished({ startingDate, }) {
        const startingDateObj = startingDate instanceof Date ? startingDate : new Date(startingDate);
        await this.saleInvoicesCost.writeCostLotsGLEntries(startingDateObj);
    }
    async syncItemsQuantityOnceInventoryTransactionsDeleted({ oldInventoryTransactions, trx, }) {
        const itemsQuantityChanges = this.itemsQuantitySync.getReverseItemsQuantityChanges(oldInventoryTransactions);
        await this.itemsQuantitySync.changeItemsQuantity(itemsQuantityChanges, trx);
    }
    async handleScheduleItemsCostOnInventoryTransactionsDeleted({ transactionType, oldInventoryTransactions, trx, }) {
        const ignoreWithTransactionTypes = ['OpeningItem'];
        if (ignoreWithTransactionTypes.indexOf(transactionType) !== -1) {
            return;
        }
        const inventoryItemsIds = (0, lodash_1.map)(oldInventoryTransactions, 'itemId');
        const startingDates = (0, lodash_1.map)(oldInventoryTransactions, 'date');
        const startingDate = new Date((0, lodash_1.head)(startingDates));
        (0, TransactionsHooks_1.runAfterTransaction)(trx, async () => {
            try {
                await this.saleInvoicesCost.scheduleComputeCostByItemsIds(inventoryItemsIds, startingDate);
            }
            catch (error) {
                console.error(error);
            }
        });
    }
};
exports.InventoryCostSubscriber = InventoryCostSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventory.onInventoryTransactionsCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InventoryCostSubscriber.prototype, "syncItemsQuantityOnceInventoryTransactionsCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventory.onInventoryTransactionsCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InventoryCostSubscriber.prototype, "handleScheduleItemsCostOnInventoryTransactionsCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventory.onInventoryTransactionsCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InventoryCostSubscriber.prototype, "markGlobalSettingsComputeItems", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventory.onInventoryCostEntriesWritten),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InventoryCostSubscriber.prototype, "markGlobalSettingsComputeItemsCompeted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventory.onComputeItemCostJobCompleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InventoryCostSubscriber.prototype, "onComputeItemCostJobFinished", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventory.onInventoryTransactionsDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InventoryCostSubscriber.prototype, "syncItemsQuantityOnceInventoryTransactionsDeleted", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventory.onInventoryTransactionsDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InventoryCostSubscriber.prototype, "handleScheduleItemsCostOnInventoryTransactionsDeleted", null);
exports.InventoryCostSubscriber = InventoryCostSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [SalesInvoicesCost_1.SaleInvoicesCost,
        InventoryItemsQuantitySync_service_1.InventoryItemsQuantitySyncService,
        InventoryComputeCost_service_1.InventoryComputeCostService,
        ImportALS_1.ImportAls])
], InventoryCostSubscriber);
//# sourceMappingURL=InventoryCost.subscriber.js.map