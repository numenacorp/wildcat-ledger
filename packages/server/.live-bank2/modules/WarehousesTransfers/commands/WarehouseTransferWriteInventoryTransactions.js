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
exports.WarehouseTransferInventoryTransactions = void 0;
const common_1 = require("@nestjs/common");
const InventoryTransactions_service_1 = require("../../InventoryCost/commands/InventoryTransactions.service");
let WarehouseTransferInventoryTransactions = class WarehouseTransferInventoryTransactions {
    constructor(inventory) {
        this.inventory = inventory;
        this.writeAllInventoryTransactions = async (warehouseTransfer, override, trx) => {
            const inventoryTransactions = this.getWarehouseTransferInventoryTransactions(warehouseTransfer);
            await this.inventory.recordInventoryTransactions(inventoryTransactions, override, trx);
        };
        this.writeInitiateInventoryTransactions = async (warehouseTransfer, override, trx) => {
            const inventoryTransactions = this.getWarehouseFromTransferInventoryTransactions(warehouseTransfer);
            await this.inventory.recordInventoryTransactions(inventoryTransactions, override, trx);
        };
        this.writeTransferredInventoryTransactions = async (warehouseTransfer, override, trx) => {
            const inventoryTransactions = this.getWarehouseToTransferInventoryTransactions(warehouseTransfer);
            await this.inventory.recordInventoryTransactions(inventoryTransactions, override, trx);
        };
        this.revertInventoryTransactions = async (warehouseTransferId, trx) => {
            await this.inventory.deleteInventoryTransactions(warehouseTransferId, 'WarehouseTransfer', trx);
        };
        this.getWarehouseFromTransferInventoryTransactions = (warehouseTransfer) => {
            const commonEntry = {
                date: warehouseTransfer.date,
                transactionType: 'WarehouseTransfer',
                transactionId: warehouseTransfer.id,
            };
            return warehouseTransfer.entries.map((entry) => ({
                ...commonEntry,
                entryId: entry.id,
                itemId: entry.itemId,
                quantity: entry.quantity,
                rate: entry.cost,
                direction: 'OUT',
                warehouseId: warehouseTransfer.fromWarehouseId,
            }));
        };
        this.getWarehouseToTransferInventoryTransactions = (warehouseTransfer) => {
            const commonEntry = {
                date: warehouseTransfer.date,
                transactionType: 'WarehouseTransfer',
                transactionId: warehouseTransfer.id,
            };
            return warehouseTransfer.entries.map((entry) => ({
                ...commonEntry,
                entryId: entry.id,
                itemId: entry.itemId,
                quantity: entry.quantity,
                rate: entry.cost,
                direction: 'IN',
                warehouseId: warehouseTransfer.toWarehouseId,
            }));
        };
        this.getWarehouseTransferInventoryTransactions = (warehouseTransfer) => {
            const toTransactions = this.getWarehouseToTransferInventoryTransactions(warehouseTransfer);
            const fromTransactions = this.getWarehouseFromTransferInventoryTransactions(warehouseTransfer);
            return [...toTransactions, ...fromTransactions];
        };
    }
};
exports.WarehouseTransferInventoryTransactions = WarehouseTransferInventoryTransactions;
exports.WarehouseTransferInventoryTransactions = WarehouseTransferInventoryTransactions = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventoryTransactions_service_1.InventoryTransactionsService])
], WarehouseTransferInventoryTransactions);
//# sourceMappingURL=WarehouseTransferWriteInventoryTransactions.js.map