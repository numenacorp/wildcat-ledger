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
exports.SaleInvoiceCostGLEntries = void 0;
const R = require("ramda");
const common_1 = require("@nestjs/common");
const InventoryCostLotTracker_1 = require("../InventoryCost/models/InventoryCostLotTracker");
const LedgerStorage_service_1 = require("../Ledger/LedgerStorage.service");
const utils_1 = require("../InventoryCost/utils");
const Ledger_1 = require("../Ledger/Ledger");
const Account_1 = require("../../interfaces/Account");
const AccountingBasis_1 = require("../../common/types/AccountingBasis");
const increment_1 = require("../../utils/increment");
let SaleInvoiceCostGLEntries = class SaleInvoiceCostGLEntries {
    constructor(ledgerStorage, inventoryCostLotTracker) {
        this.ledgerStorage = ledgerStorage;
        this.inventoryCostLotTracker = inventoryCostLotTracker;
        this.writeInventoryCostJournalEntries = async (startingDate, trx) => {
            const inventoryCostLotTrans = await this.inventoryCostLotTracker()
                .query()
                .where('direction', 'OUT')
                .where('transaction_type', 'SaleInvoice')
                .where('cost', '>', 0)
                .modify('filterDateRange', startingDate)
                .orderBy('date', 'ASC')
                .withGraphFetched('invoice')
                .withGraphFetched('item')
                .withGraphFetched('itemEntry');
            const ledger = this.getInventoryCostLotsLedger(inventoryCostLotTrans);
            await this.ledgerStorage.commit(ledger, trx);
        };
        this.getInventoryCostLotsLedger = (inventoryCostLots) => {
            const inventoryTransactions = (0, utils_1.groupInventoryTransactionsByTypeId)(inventoryCostLots);
            const entries = inventoryTransactions
                .map(this.getSaleInvoiceCostGLEntries)
                .flat();
            return new Ledger_1.Ledger(entries);
        };
        this.getInvoiceCostGLCommonEntry = (inventoryCostLot) => {
            return {
                currencyCode: inventoryCostLot.invoice.currencyCode,
                exchangeRate: inventoryCostLot.invoice.exchangeRate,
                transactionType: inventoryCostLot.transactionType,
                transactionId: inventoryCostLot.transactionId,
                transactionNumber: inventoryCostLot.invoice.invoiceNo,
                referenceNumber: inventoryCostLot.invoice.referenceNo,
                date: inventoryCostLot.date,
                indexGroup: 20,
                costable: true,
                basis: AccountingBasis_1.AccountingBasis.Accrual,
                createdAt: inventoryCostLot.createdAt,
                debit: 0,
                credit: 0,
                branchId: inventoryCostLot.invoice.branchId,
            };
        };
        this.getInventoryCostGLEntry = R.curry((getIndexIncrement, inventoryCostLot) => {
            const commonEntry = this.getInvoiceCostGLCommonEntry(inventoryCostLot);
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
        this.getSaleInvoiceCostGLEntries = (inventoryCostLots) => {
            const getIndexIncrement = (0, increment_1.increment)(0);
            const getInventoryLotEntry = this.getInventoryCostGLEntry(getIndexIncrement);
            return inventoryCostLots.map((t) => getInventoryLotEntry(t)).flat();
        };
    }
};
exports.SaleInvoiceCostGLEntries = SaleInvoiceCostGLEntries;
exports.SaleInvoiceCostGLEntries = SaleInvoiceCostGLEntries = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(InventoryCostLotTracker_1.InventoryCostLotTracker.name)),
    __metadata("design:paramtypes", [LedgerStorage_service_1.LedgerStorageService, Function])
], SaleInvoiceCostGLEntries);
//# sourceMappingURL=SaleInvoiceCostGLEntries.js.map