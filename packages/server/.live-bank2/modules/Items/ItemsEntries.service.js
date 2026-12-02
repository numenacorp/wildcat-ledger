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
exports.ItemsEntriesService = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const Item_1 = require("./models/Item");
const ItemEntry_1 = require("../TransactionItemEntry/models/ItemEntry");
const ServiceError_1 = require("./ServiceError");
const entries_amount_diff_1 = require("../../utils/entries-amount-diff");
const ERRORS = {
    ITEMS_NOT_FOUND: 'ITEMS_NOT_FOUND',
    ENTRIES_IDS_NOT_FOUND: 'ENTRIES_IDS_NOT_FOUND',
    NOT_PURCHASE_ABLE_ITEMS: 'NOT_PURCHASE_ABLE_ITEMS',
    NOT_SELL_ABLE_ITEMS: 'NOT_SELL_ABLE_ITEMS',
};
let ItemsEntriesService = class ItemsEntriesService {
    constructor(itemModel, itemEntryModel) {
        this.itemModel = itemModel;
        this.itemEntryModel = itemEntryModel;
        this.setItemsEntriesDefaultAccounts = async (entries) => {
            const entriesItemsIds = entries.map((e) => e.itemId);
            const items = await this.itemModel().query().whereIn('id', entriesItemsIds);
            return entries.map((entry) => {
                const item = items.find((i) => i.id === entry.itemId);
                if (!item) {
                    throw new Error(`Item with id ${entry.itemId} not found`);
                }
                return {
                    ...entry,
                    sellAccountId: entry.sellAccountId || item.sellAccountId,
                    ...(item.type === 'inventory' && {
                        costAccountId: entry.costAccountId || item.costAccountId,
                    }),
                };
            });
        };
    }
    async getInventoryEntries(referenceType, referenceId) {
        const itemsEntries = await this.itemEntryModel()
            .query()
            .where('reference_type', referenceType)
            .where('reference_id', referenceId);
        const inventoryItems = await this.itemModel()
            .query()
            .whereIn('id', (0, lodash_1.map)(itemsEntries, 'itemId'))
            .where('type', 'inventory');
        const inventoryItemsIds = (0, lodash_1.map)(inventoryItems, 'id');
        return itemsEntries.filter((itemEntry) => inventoryItemsIds.indexOf(itemEntry.itemId) !== -1);
    }
    async filterInventoryEntries(entries, trx) {
        const entriesItemsIds = entries.map((e) => e.itemId);
        const inventoryItems = await this.itemModel()
            .query(trx)
            .whereIn('id', entriesItemsIds)
            .where('type', 'inventory');
        return entries.filter((entry) => inventoryItems.some((item) => item.id === entry.itemId));
    }
    async validateItemsIdsExistance(itemEntries) {
        const itemsIds = itemEntries.map((e) => e.itemId);
        const foundItems = await this.itemModel().query().whereIn('id', itemsIds);
        const foundItemsIds = foundItems.map((item) => item.id);
        const notFoundItemsIds = (0, lodash_1.difference)(itemsIds, foundItemsIds);
        if (notFoundItemsIds.length > 0) {
            throw new ServiceError_1.ServiceError(ERRORS.ITEMS_NOT_FOUND);
        }
        return foundItems;
    }
    async validateEntriesIdsExistance(referenceId, referenceType, billEntries) {
        const entriesIds = billEntries
            .filter((e) => e.id)
            .map((e) => e.id);
        const storedEntries = await this.itemEntryModel()
            .query()
            .whereIn('reference_id', [referenceId])
            .whereIn('reference_type', [referenceType]);
        const storedEntriesIds = storedEntries.map((entry) => entry.id);
        const notFoundEntriesIds = (0, lodash_1.difference)(entriesIds, storedEntriesIds);
        if (notFoundEntriesIds.length > 0) {
            throw new ServiceError_1.ServiceError(ERRORS.ENTRIES_IDS_NOT_FOUND);
        }
    }
    async validateNonPurchasableEntriesItems(itemEntries) {
        const itemsIds = itemEntries.map((e) => e.itemId);
        const purchasbleItems = await this.itemModel()
            .query()
            .where('purchasable', true)
            .whereIn('id', itemsIds);
        const purchasbleItemsIds = purchasbleItems.map((item) => item.id);
        const notPurchasableItems = (0, lodash_1.difference)(itemsIds, purchasbleItemsIds);
        if (notPurchasableItems.length > 0) {
            throw new ServiceError_1.ServiceError(ERRORS.NOT_PURCHASE_ABLE_ITEMS);
        }
    }
    async validateNonSellableEntriesItems(itemEntries) {
        const itemsIds = itemEntries.map((e) => e.itemId);
        const sellableItems = await this.itemModel()
            .query()
            .where('sellable', true)
            .whereIn('id', itemsIds);
        const sellableItemsIds = sellableItems.map((item) => item.id);
        const nonSellableItems = (0, lodash_1.difference)(itemsIds, sellableItemsIds);
        if (nonSellableItems.length > 0) {
            throw new ServiceError_1.ServiceError(ERRORS.NOT_SELL_ABLE_ITEMS);
        }
    }
    async changeItemsQuantity(entries, oldEntries) {
        const opers = [];
        const diffEntries = (0, entries_amount_diff_1.entriesAmountDiff)(entries, oldEntries, 'quantity', 'itemId');
        diffEntries.forEach((entry) => {
            const changeQuantityOper = this.itemModel()
                .query()
                .where({ id: entry.itemId, type: 'inventory' })
                .modify('updateQuantityOnHand', entry.quantity);
            opers.push(changeQuantityOper);
        });
        await Promise.all(opers);
    }
    async incrementItemsEntries(entries) {
        return this.changeItemsQuantity(entries);
    }
    async decrementItemsQuantity(entries) {
        return this.changeItemsQuantity(entries.map((entry) => ({
            ...entry,
            quantity: entry.quantity * -1,
        })));
    }
    getTotalItemsEntries(entries) {
        return (0, lodash_1.sumBy)(entries, (e) => ItemEntry_1.ItemEntry.calcAmount(e));
    }
    getNonZeroEntries(entries) {
        return entries.filter((e) => e.taxRate > 0);
    }
};
exports.ItemsEntriesService = ItemsEntriesService;
exports.ItemsEntriesService = ItemsEntriesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Item_1.Item.name)),
    __param(1, (0, common_1.Inject)(ItemEntry_1.ItemEntry.name)),
    __metadata("design:paramtypes", [Function, Function])
], ItemsEntriesService);
//# sourceMappingURL=ItemsEntries.service.js.map