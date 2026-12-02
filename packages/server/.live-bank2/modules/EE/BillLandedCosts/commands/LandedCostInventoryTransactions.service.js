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
exports.LandedCostInventoryTransactions = void 0;
const common_1 = require("@nestjs/common");
const utils_1 = require("../utils");
const InventoryTransactions_service_1 = require("../../../InventoryCost/commands/InventoryTransactions.service");
let LandedCostInventoryTransactions = class LandedCostInventoryTransactions {
    constructor(inventoryTransactionsService) {
        this.inventoryTransactionsService = inventoryTransactionsService;
        this.recordInventoryTransactions = async (billLandedCost, bill, trx) => {
            const allocateEntries = (0, utils_1.mergeLocatedWithBillEntries)(billLandedCost.allocateEntries, bill.entries);
            const inventoryTransactions = allocateEntries.map((allocateEntry) => ({
                date: bill.billDate,
                itemId: allocateEntry.entry.itemId,
                direction: 'IN',
                quantity: null,
                rate: allocateEntry.cost,
                transactionType: 'LandedCost',
                transactionId: billLandedCost.id,
                entryId: allocateEntry.entryId,
            }));
            return this.inventoryTransactionsService.recordInventoryTransactions(inventoryTransactions, false, trx);
        };
        this.removeInventoryTransactions = (landedCostId, trx) => {
            return this.inventoryTransactionsService.deleteInventoryTransactions(landedCostId, 'LandedCost', trx);
        };
    }
};
exports.LandedCostInventoryTransactions = LandedCostInventoryTransactions;
exports.LandedCostInventoryTransactions = LandedCostInventoryTransactions = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventoryTransactions_service_1.InventoryTransactionsService])
], LandedCostInventoryTransactions);
//# sourceMappingURL=LandedCostInventoryTransactions.service.js.map