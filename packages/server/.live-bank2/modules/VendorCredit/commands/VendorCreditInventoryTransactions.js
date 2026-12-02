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
exports.VendorCreditInventoryTransactions = void 0;
const common_1 = require("@nestjs/common");
const InventoryTransactions_service_1 = require("../../InventoryCost/commands/InventoryTransactions.service");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
let VendorCreditInventoryTransactions = class VendorCreditInventoryTransactions {
    constructor(inventoryService, itemsEntriesService) {
        this.inventoryService = inventoryService;
        this.itemsEntriesService = itemsEntriesService;
        this.createInventoryTransactions = async (vendorCredit, trx, override = false) => {
            const inventoryEntries = await this.itemsEntriesService.filterInventoryEntries(vendorCredit.entries);
            const transaction = {
                transactionId: vendorCredit.id,
                transactionType: 'VendorCredit',
                transactionNumber: vendorCredit.vendorCreditNumber,
                exchangeRate: vendorCredit.exchangeRate,
                date: vendorCredit.vendorCreditDate,
                direction: 'OUT',
                entries: inventoryEntries,
                warehouseId: vendorCredit.warehouseId,
                createdAt: vendorCredit.createdAt,
            };
            await this.inventoryService.recordInventoryTransactionsFromItemsEntries(transaction, override, trx);
        };
    }
    async editInventoryTransactions(_vendorCreditId, vendorCredit, trx) {
        await this.createInventoryTransactions(vendorCredit, trx, true);
    }
    async deleteInventoryTransactions(vendorCreditId, trx) {
        await this.inventoryService.deleteInventoryTransactions(vendorCreditId, 'VendorCredit', trx);
    }
};
exports.VendorCreditInventoryTransactions = VendorCreditInventoryTransactions;
exports.VendorCreditInventoryTransactions = VendorCreditInventoryTransactions = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [InventoryTransactions_service_1.InventoryTransactionsService,
        ItemsEntries_service_1.ItemsEntriesService])
], VendorCreditInventoryTransactions);
//# sourceMappingURL=VendorCreditInventoryTransactions.js.map