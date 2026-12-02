"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarehousesItemsQuantity = void 0;
const lodash_1 = require("lodash");
class WarehousesItemsQuantity {
    constructor() {
        this.balanceMap = {};
        this.get = (warehouseId, itemId) => {
            return (0, lodash_1.get)(this.balanceMap, `${warehouseId}.${itemId}`, 0);
        };
        this.set = (warehouseId, itemId, amount) => {
            if (!(0, lodash_1.get)(this.balanceMap, warehouseId)) {
                (0, lodash_1.set)(this.balanceMap, warehouseId, {});
            }
            (0, lodash_1.set)(this.balanceMap, `${warehouseId}.${itemId}`, amount);
            return this;
        };
        this.increment = (warehouseId, itemId, amount) => {
            const oldAmount = this.get(warehouseId, itemId);
            return this.set(warehouseId, itemId, oldAmount + amount);
        };
        this.decrement = (warehouseId, itemId, amount) => {
            const oldAmount = this.get(warehouseId, itemId);
            return this.set(warehouseId, itemId, oldAmount - amount);
        };
        this.reverse = () => {
            const collection = this.toArray();
            collection.forEach((change) => {
                this.set(change.warehouseId, change.itemId, change.amount * -1);
            });
            return this;
        };
        this.toArray = () => {
            return (0, lodash_1.chain)(this.balanceMap)
                .toPairs()
                .map(([warehouseId, item]) => {
                const pairs = (0, lodash_1.toPairs)(item);
                return pairs.map(([itemId, amount]) => ({
                    itemId: parseInt(itemId),
                    warehouseId: parseInt(warehouseId),
                    amount,
                }));
            })
                .flatten()
                .value();
        };
    }
}
exports.WarehousesItemsQuantity = WarehousesItemsQuantity;
WarehousesItemsQuantity.fromInventoryTransaction = (inventoryTransactions) => {
    const warehouseTransactions = inventoryTransactions.filter((transaction) => transaction.warehouseId);
    const warehouseItemsQuantity = new WarehousesItemsQuantity();
    warehouseTransactions.forEach((transaction) => {
        const change = transaction.direction === 'IN'
            ? warehouseItemsQuantity.increment
            : warehouseItemsQuantity.decrement;
        change(transaction.warehouseId, transaction.itemId, transaction.quantity);
    });
    return warehouseItemsQuantity;
};
//# sourceMappingURL=WarehousesItemsQuantity.js.map