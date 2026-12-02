"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryAdjustmentsGL = void 0;
const R = require("ramda");
const Account_1 = require("../../../../interfaces/Account");
const Ledger_1 = require("../../../Ledger/Ledger");
class InventoryAdjustmentsGL {
    constructor(inventoryAdjustmentModel) {
        this.getAdjustmentGLInventoryEntry = R.curry((entry, index) => {
            const commonEntry = this.adjustmentGLCommonEntry;
            const amount = entry.cost * entry.quantity;
            return {
                ...commonEntry,
                debit: amount,
                accountId: entry.item.inventoryAccountId,
                accountNormal: Account_1.AccountNormal.DEBIT,
                index,
            };
        });
        this.inventoryAdjustment = inventoryAdjustmentModel;
    }
    setBaseCurrency(baseCurrency) {
        this.baseCurrency = baseCurrency;
        return this;
    }
    get adjustmentGLCommonEntry() {
        return {
            currencyCode: this.baseCurrency,
            exchangeRate: 1,
            transactionId: this.inventoryAdjustment.id,
            transactionType: 'InventoryAdjustment',
            referenceNumber: this.inventoryAdjustment.referenceNo,
            date: this.inventoryAdjustment.date,
            userId: this.inventoryAdjustment.userId,
            branchId: this.inventoryAdjustment.branchId,
            createdAt: this.inventoryAdjustment.createdAt,
            credit: 0,
            debit: 0,
        };
    }
    getAdjustmentGLCostEntry(entry, index) {
        const commonEntry = this.adjustmentGLCommonEntry;
        const amount = entry.cost * entry.quantity;
        return {
            ...commonEntry,
            accountId: this.inventoryAdjustment.adjustmentAccountId,
            accountNormal: Account_1.AccountNormal.DEBIT,
            credit: amount,
            index: index + 2,
        };
    }
    getAdjustmentGLItemEntry(entry, index) {
        const getInventoryEntry = this.getAdjustmentGLInventoryEntry();
        const inventoryEntry = getInventoryEntry(entry, index);
        const costEntry = this.getAdjustmentGLCostEntry(entry, index);
        return [inventoryEntry, costEntry];
    }
    getIncrementAdjustmentGLEntries() {
        return this.inventoryAdjustment.entries
            .map((entry, index) => this.getAdjustmentGLItemEntry(entry, index))
            .flat();
    }
    getAdjustmentGL() {
        const entries = this.getIncrementAdjustmentGLEntries();
        return new Ledger_1.Ledger(entries);
    }
}
exports.InventoryAdjustmentsGL = InventoryAdjustmentsGL;
//# sourceMappingURL=InventoryAdjustmentGL.js.map