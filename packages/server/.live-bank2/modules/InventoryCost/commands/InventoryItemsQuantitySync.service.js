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
exports.InventoryItemsQuantitySyncService = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const Item_1 = require("../../Items/models/Item");
const common_2 = require("@nestjs/common");
let InventoryItemsQuantitySyncService = class InventoryItemsQuantitySyncService {
    constructor(itemModel) {
        this.itemModel = itemModel;
    }
    reverseInventoryTransactions(inventroyTransactions) {
        return inventroyTransactions.map((transaction) => {
            const cloned = transaction.$clone();
            cloned.direction = cloned.direction === 'OUT' ? 'IN' : 'OUT';
            return cloned;
        });
    }
    getReverseItemsQuantityChanges(inventroyTransactions) {
        const reversedTransactions = this.reverseInventoryTransactions(inventroyTransactions);
        return this.getItemsQuantityChanges(reversedTransactions);
    }
    getItemsQuantityChanges(inventroyTransactions) {
        const balanceMap = {};
        inventroyTransactions.forEach((inventoryTransaction) => {
            const { itemId, direction, quantity } = inventoryTransaction;
            if (!balanceMap[itemId]) {
                balanceMap[itemId] = 0;
            }
            balanceMap[itemId] += direction === 'IN' ? quantity : 0;
            balanceMap[itemId] -= direction === 'OUT' ? quantity : 0;
        });
        return Object.entries(balanceMap).map(([itemId, balanceChange]) => ({
            itemId: (0, lodash_1.toSafeInteger)(itemId),
            balanceChange,
        }));
    }
    async changeItemsQuantity(itemsQuantity, trx) {
        const opers = [];
        itemsQuantity.forEach((itemQuantity) => {
            if (!itemQuantity.balanceChange)
                return;
            const changeQuantityOper = this.itemModel()
                .query(trx)
                .where({ id: itemQuantity.itemId, type: 'inventory' })
                .modify('updateQuantityOnHand', itemQuantity.balanceChange);
            opers.push(changeQuantityOper);
        });
        await Promise.all(opers);
    }
};
exports.InventoryItemsQuantitySyncService = InventoryItemsQuantitySyncService;
exports.InventoryItemsQuantitySyncService = InventoryItemsQuantitySyncService = __decorate([
    (0, common_2.Injectable)(),
    __param(0, (0, common_1.Inject)(Item_1.Item.name)),
    __metadata("design:paramtypes", [Function])
], InventoryItemsQuantitySyncService);
//# sourceMappingURL=InventoryItemsQuantitySync.service.js.map