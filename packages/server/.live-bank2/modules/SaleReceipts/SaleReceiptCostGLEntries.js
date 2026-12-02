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
exports.SaleReceiptCostGLEntries = void 0;
const R = require("ramda");
const common_1 = require("@nestjs/common");
const InventoryCostLotTracker_1 = require("../InventoryCost/models/InventoryCostLotTracker");
const LedgerStorage_service_1 = require("../Ledger/LedgerStorage.service");
const utils_1 = require("../InventoryCost/utils");
const Ledger_1 = require("../Ledger/Ledger");
const Account_1 = require("../../interfaces/Account");
const increment_1 = require("../../utils/increment");
let SaleReceiptCostGLEntries = class SaleReceiptCostGLEntries {
    constructor(ledgerStorage, inventoryCostLotTracker) {
        this.ledgerStorage = ledgerStorage;
        this.inventoryCostLotTracker = inventoryCostLotTracker;
        this.writeInventoryCostJournalEntries = async (startingDate, trx) => {
            const inventoryCostLotTrans = await this.inventoryCostLotTracker()
                .query()
                .where('direction', 'OUT')
                .where('transaction_type', 'SaleReceipt')
                .where('cost', '>', 0)
                .modify('filterDateRange', startingDate)
                .orderBy('date', 'ASC')
                .withGraphFetched('receipt')
                .withGraphFetched('item')
                .withGraphFetched('itemEntry');
            const ledger = this.getInventoryCostLotsLedger(inventoryCostLotTrans);
            await this.ledgerStorage.commit(ledger, trx);
        };
        this.getInventoryCostLotsLedger = (inventoryCostLots) => {
            const inventoryTransactions = (0, utils_1.groupInventoryTransactionsByTypeId)(inventoryCostLots);
            const entries = inventoryTransactions
                .map(this.getSaleReceiptCostGLEntries)
                .flat();
            return new Ledger_1.Ledger(entries);
        };
        this.getReceiptCostGLCommonEntry = (inventoryCostLot) => {
            return {
                currencyCode: inventoryCostLot.receipt.currencyCode,
                exchangeRate: inventoryCostLot.receipt.exchangeRate,
                transactionType: inventoryCostLot.transactionType,
                transactionId: inventoryCostLot.transactionId,
                transactionNumber: inventoryCostLot.receipt.receiptNumber,
                referenceNumber: inventoryCostLot.receipt.referenceNo,
                date: inventoryCostLot.date,
                indexGroup: 20,
                costable: true,
                createdAt: inventoryCostLot.createdAt,
                debit: 0,
                credit: 0,
                branchId: inventoryCostLot.receipt.branchId,
            };
        };
        this.getInventoryCostGLEntry = R.curry((getIndexIncrement, inventoryCostLot) => {
            const commonEntry = this.getReceiptCostGLCommonEntry(inventoryCostLot);
            const costAccountId = inventoryCostLot.costAccountId || inventoryCostLot.item.costAccountId;
            const description = inventoryCostLot.itemEntry?.description || null;
            const costEntry = {
                ...commonEntry,
                debit: inventoryCostLot.cost,
                accountId: costAccountId,
                accountNormal: Account_1.AccountNormal.DEBIT,
                itemId: inventoryCostLot.itemId,
                note: description,
                index: getIndexIncrement(),
            };
            const inventoryEntry = {
                ...commonEntry,
                credit: inventoryCostLot.cost,
                accountId: inventoryCostLot.item.inventoryAccountId,
                accountNormal: Account_1.AccountNormal.DEBIT,
                itemId: inventoryCostLot.itemId,
                note: description,
                index: getIndexIncrement(),
            };
            return [costEntry, inventoryEntry];
        });
        this.getSaleReceiptCostGLEntries = (inventoryCostLots) => {
            const getIndexIncrement = (0, increment_1.increment)(0);
            const getInventoryLotEntry = this.getInventoryCostGLEntry(getIndexIncrement);
            return inventoryCostLots.map((t) => getInventoryLotEntry(t)).flat();
        };
    }
};
exports.SaleReceiptCostGLEntries = SaleReceiptCostGLEntries;
exports.SaleReceiptCostGLEntries = SaleReceiptCostGLEntries = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(InventoryCostLotTracker_1.InventoryCostLotTracker.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService, Function])
], SaleReceiptCostGLEntries);
//# sourceMappingURL=SaleReceiptCostGLEntries.js.map