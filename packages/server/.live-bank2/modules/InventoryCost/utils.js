"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.groupInventoryTransactionsByTypeId = groupInventoryTransactionsByTypeId;
exports.transformItemEntriesToInventory = transformItemEntriesToInventory;
const lodash_1 = require("lodash");
const lodash_2 = require("lodash");
function groupInventoryTransactionsByTypeId(transactions) {
    return (0, lodash_1.chain)(transactions)
        .groupBy((t) => `${t.transactionType}-${t.transactionId}`)
        .values()
        .value();
}
function transformItemEntriesToInventory(transaction) {
    const exchangeRate = transaction.exchangeRate || 1;
    return transaction.entries.map((entry) => ({
        ...(0, lodash_2.pick)(entry, ['itemId', 'quantity']),
        rate: entry.rate * exchangeRate,
        transactionType: transaction.transactionType,
        transactionId: transaction.transactionId,
        direction: transaction.direction,
        date: transaction.date,
        entryId: entry.id,
        createdAt: transaction.createdAt,
        costAccountId: entry.costAccountId,
        warehouseId: entry.warehouseId || transaction.warehouseId,
        meta: {
            transactionNumber: transaction.transactionNumber,
            description: entry.description,
        },
    }));
}
//# sourceMappingURL=utils.js.map