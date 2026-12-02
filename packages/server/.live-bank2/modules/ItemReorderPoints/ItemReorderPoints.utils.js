"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getChangedInventoryItemIds = getChangedInventoryItemIds;
exports.normalizeReorderPointValue = normalizeReorderPointValue;
function getChangedInventoryItemIds(transactions) {
    if (!Array.isArray(transactions)) {
        return [];
    }
    const netChanges = new Map();
    transactions.forEach((transaction) => {
        if (transaction.quantity === null || transaction.quantity === undefined) {
            return;
        }
        const itemId = Number(transaction.itemId);
        const quantity = Number(transaction.quantity);
        if (!Number.isFinite(itemId) || !Number.isFinite(quantity)) {
            return;
        }
        const change = transaction.direction === 'IN' ? quantity : -quantity;
        netChanges.set(itemId, (netChanges.get(itemId) ?? 0) + change);
    });
    return [...netChanges.entries()]
        .filter(([, change]) => Number(change.toFixed(3)) !== 0)
        .map(([itemId]) => itemId);
}
function normalizeReorderPointValue(value) {
    if (value === null || value === undefined || value === '') {
        return null;
    }
    const parsedValue = Number(value);
    return Number.isFinite(parsedValue) ? parsedValue : null;
}
//# sourceMappingURL=ItemReorderPoints.utils.js.map