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
exports.WarehousesItemsQuantitySyncSubscriber = void 0;
const WarehousesItemsQuantitySync_1 = require("./WarehousesItemsQuantitySync");
const WarehousesSettings_1 = require("../WarehousesSettings");
const event_emitter_1 = require("@nestjs/event-emitter");
const common_1 = require("@nestjs/common");
const events_1 = require("../../../common/events/events");
let WarehousesItemsQuantitySyncSubscriber = class WarehousesItemsQuantitySyncSubscriber {
    constructor(warehousesItemsQuantitySync, warehousesSettings) {
        this.warehousesItemsQuantitySync = warehousesItemsQuantitySync;
        this.warehousesSettings = warehousesSettings;
    }
    async syncWarehousesItemsQuantityOnInventoryTransCreated({ inventoryTransactions, trx, }) {
        const isActive = await this.warehousesSettings.isMultiWarehousesActive();
        if (!isActive)
            return;
        await this.warehousesItemsQuantitySync.mutateWarehousesItemsQuantityFromTransactions(inventoryTransactions, trx);
    }
    async syncWarehousesItemsQuantityOnInventoryTransDeleted({ oldInventoryTransactions, trx, }) {
        const isActive = await this.warehousesSettings.isMultiWarehousesActive();
        if (!isActive)
            return;
        await this.warehousesItemsQuantitySync.reverseWarehousesItemsQuantityFromTransactions(oldInventoryTransactions, trx);
    }
};
exports.WarehousesItemsQuantitySyncSubscriber = WarehousesItemsQuantitySyncSubscriber;
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventory.onInventoryTransactionsCreated),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WarehousesItemsQuantitySyncSubscriber.prototype, "syncWarehousesItemsQuantityOnInventoryTransCreated", null);
__decorate([
    (0, event_emitter_1.OnEvent)(events_1.events.inventory.onInventoryTransactionsDeleted),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WarehousesItemsQuantitySyncSubscriber.prototype, "syncWarehousesItemsQuantityOnInventoryTransDeleted", null);
exports.WarehousesItemsQuantitySyncSubscriber = WarehousesItemsQuantitySyncSubscriber = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [WarehousesItemsQuantitySync_1.WarehousesItemsQuantitySync,
        WarehousesSettings_1.WarehousesSettings])
], WarehousesItemsQuantitySyncSubscriber);
//# sourceMappingURL=WarehousesItemsQuantitySynSubscriber.js.map