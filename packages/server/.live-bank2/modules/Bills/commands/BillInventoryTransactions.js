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
exports.BillInventoryTransactions = void 0;
const Bill_1 = require("../models/Bill");
const common_1 = require("@nestjs/common");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const InventoryTransactions_service_1 = require("../../InventoryCost/commands/InventoryTransactions.service");
let BillInventoryTransactions = class BillInventoryTransactions {
    constructor(itemsEntriesService, inventoryTransactionsService, bill) {
        this.itemsEntriesService = itemsEntriesService;
        this.inventoryTransactionsService = inventoryTransactionsService;
        this.bill = bill;
    }
    async recordInventoryTransactions(billId, override, trx) {
        const bill = await this.bill()
            .query(trx)
            .findById(billId)
            .withGraphFetched('entries');
        const inventoryEntries = await this.itemsEntriesService.filterInventoryEntries(bill.entries);
        const transaction = {
            transactionId: bill.id,
            transactionType: 'Bill',
            exchangeRate: bill.exchangeRate,
            date: bill.billDate,
            direction: 'IN',
            entries: inventoryEntries,
            createdAt: bill.createdAt,
            warehouseId: bill.warehouseId,
        };
        await this.inventoryTransactionsService.recordInventoryTransactionsFromItemsEntries(transaction, override, trx);
    }
    async revertInventoryTransactions(billId, trx) {
        await this.inventoryTransactionsService.deleteInventoryTransactions(billId, 'Bill', trx);
    }
};
exports.BillInventoryTransactions = BillInventoryTransactions;
exports.BillInventoryTransactions = BillInventoryTransactions = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Bill_1.Bill.name)),
    __metadata("design:paramtypes", [ItemsEntries_service_1.ItemsEntriesService,
        InventoryTransactions_service_1.InventoryTransactionsService, Function])
], BillInventoryTransactions);
//# sourceMappingURL=BillInventoryTransactions.js.map