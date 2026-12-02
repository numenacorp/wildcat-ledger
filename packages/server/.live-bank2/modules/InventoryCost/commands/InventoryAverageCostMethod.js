"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryAverageCostMethod = void 0;
const lodash_1 = require("lodash");
class InventoryAverageCostMethod {
    constructor() { }
    getCost(rate, quantity) {
        return quantity ? rate * quantity : rate;
    }
    trackingCostTransactions(invTransactions, openingQuantity = 0, openingCost = 0) {
        const costTransactions = [];
        let accQuantity = openingQuantity;
        let accCost = openingCost;
        invTransactions.forEach((invTransaction) => {
            const commonEntry = {
                invTransId: invTransaction.id,
                ...(0, lodash_1.pick)(invTransaction, [
                    'date',
                    'direction',
                    'itemId',
                    'quantity',
                    'rate',
                    'entryId',
                    'transactionId',
                    'transactionType',
                    'createdAt',
                    'costAccountId',
                    'branchId',
                    'warehouseId',
                ]),
                inventoryTransactionId: invTransaction.id,
            };
            switch (invTransaction.direction) {
                case 'IN':
                    const inCost = this.getCost(invTransaction.rate, invTransaction.quantity);
                    accQuantity += invTransaction.quantity;
                    accCost += inCost;
                    costTransactions.push({
                        ...commonEntry,
                        cost: inCost,
                    });
                    break;
                case 'OUT':
                    const averageCost = accQuantity ? accCost / accQuantity : 0;
                    const quantity = accQuantity > 0
                        ? Math.min(invTransaction.quantity, accQuantity)
                        : invTransaction.quantity;
                    const cost = this.getCost(averageCost, quantity);
                    costTransactions.push({
                        ...commonEntry,
                        quantity,
                        cost,
                    });
                    accQuantity = Math.max(accQuantity - quantity, 0);
                    accCost = Math.max(accCost - cost, 0);
                    if (invTransaction.quantity > quantity) {
                        const remainingQuantity = Math.max(invTransaction.quantity - quantity, 0);
                        const remainingIncome = remainingQuantity * invTransaction.rate;
                        costTransactions.push({
                            ...commonEntry,
                            quantity: remainingQuantity,
                            cost: 0,
                        });
                        accQuantity = Math.max(accQuantity - remainingQuantity, 0);
                        accCost = Math.max(accCost - remainingIncome, 0);
                    }
                    break;
            }
        });
        return costTransactions;
    }
}
exports.InventoryAverageCostMethod = InventoryAverageCostMethod;
//# sourceMappingURL=InventoryAverageCostMethod.js.map