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
exports.InventoryAdjustmentInventoryTransactions = void 0;
const common_1 = require("@nestjs/common");
const InventoryTransactions_service_1 = require("../../InventoryCost/commands/InventoryTransactions.service");
let InventoryAdjustmentInventoryTransactions = class InventoryAdjustmentInventoryTransactions {
    constructor(inventoryService) {
        this.inventoryService = inventoryService;
    }
    async writeInventoryTransactions(inventoryAdjustment, override = false, trx) {
        const commonTransaction = {
            direction: inventoryAdjustment.inventoryDirection,
            date: inventoryAdjustment.date,
            transactionType: 'InventoryAdjustment',
            transactionId: inventoryAdjustment.id,
            createdAt: inventoryAdjustment.createdAt,
            costAccountId: inventoryAdjustment.adjustmentAccountId,
            branchId: inventoryAdjustment.branchId,
            warehouseId: inventoryAdjustment.warehouseId,
        };
        const inventoryTransactions = [];
        inventoryAdjustment.entries.forEach((entry) => {
            inventoryTransactions.push({
                ...commonTransaction,
                itemId: entry.itemId,
                quantity: entry.quantity,
                rate: entry.cost,
            });
        });
        await this.inventoryService.recordInventoryTransactions(inventoryTransactions, override, trx);
    }
    async revertInventoryTransactions(inventoryAdjustmentId, trx) {
        return this.inventoryService.deleteInventoryTransactions(inventoryAdjustmentId, 'InventoryAdjustment', trx);
    }
};
exports.InventoryAdjustmentInventoryTransactions = InventoryAdjustmentInventoryTransactions;
exports.InventoryAdjustmentInventoryTransactions = InventoryAdjustmentInventoryTransactions = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventoryTransactions_service_1.InventoryTransactionsService])
], InventoryAdjustmentInventoryTransactions);
//# sourceMappingURL=InventoryAdjustmentInventoryTransactions.js.map