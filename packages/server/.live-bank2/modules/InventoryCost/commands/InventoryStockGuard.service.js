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
exports.InventoryStockGuard = void 0;
const common_1 = require("@nestjs/common");
const Features_1 = require("../../../common/types/Features");
const Item_1 = require("../../Items/models/Item");
const ServiceError_1 = require("../../Items/ServiceError");
const Settings_types_1 = require("../../Settings/Settings.types");
const ItemWarehouseQuantity_1 = require("../../Warehouses/models/ItemWarehouseQuantity");
const InventoryCost_constants_1 = require("../InventoryCost.constants");
const InventoryTransaction_1 = require("../models/InventoryTransaction");
let InventoryStockGuard = class InventoryStockGuard {
    constructor(itemModel, itemWarehouseQuantityModel, inventoryTransactionModel, settingsStore) {
        this.itemModel = itemModel;
        this.itemWarehouseQuantityModel = itemWarehouseQuantityModel;
        this.inventoryTransactionModel = inventoryTransactionModel;
        this.settingsStore = settingsStore;
    }
    async assertSufficientStock(transactions, override = false, trx) {
        const settings = await this.settingsStore();
        if (!this.isPreventStockBelowZeroEnabled(settings)) {
            return;
        }
        const newEffects = this.getStockEffects(transactions);
        if (!newEffects.size) {
            return;
        }
        const oldTransactions = override
            ? await this.findOldInventoryTransactions(transactions, trx)
            : [];
        const oldEffects = this.getStockEffects(oldTransactions);
        const netEffects = this.getNetStockEffects(newEffects, oldEffects);
        await this.assertEffects(netEffects, settings, trx);
    }
    async assertSufficientStockForDeletion(transactions, trx) {
        const settings = await this.settingsStore();
        if (!this.isPreventStockBelowZeroEnabled(settings)) {
            return;
        }
        const effects = this.getStockEffects(transactions);
        if (!effects.size) {
            return;
        }
        const reversedEffects = this.reverseStockEffects(effects);
        await this.assertEffects(reversedEffects, settings, trx);
    }
    isPreventStockBelowZeroEnabled(settings) {
        return Boolean(settings.get({
            group: 'items',
            key: InventoryCost_constants_1.PREVENT_STOCK_FROM_GOING_BELOW_ZERO_SETTING,
        }, false));
    }
    isWarehousesFeatureEnabled(settings) {
        return Boolean(settings.get({ group: 'features', key: Features_1.Features.WAREHOUSES }, false));
    }
    getStockEffects(transactions) {
        const effects = new Map();
        for (const transaction of transactions) {
            if (transaction.itemId === undefined || transaction.itemId === null) {
                continue;
            }
            if (transaction.quantity === undefined || transaction.quantity === null) {
                continue;
            }
            if (transaction.direction !== 'IN' && transaction.direction !== 'OUT') {
                continue;
            }
            const quantity = Number(transaction.quantity);
            if (!Number.isFinite(quantity) || quantity === 0) {
                continue;
            }
            const itemId = Number(transaction.itemId);
            const signedQuantity = transaction.direction === 'IN' ? quantity : -quantity;
            const effect = effects.get(itemId) ?? {
                total: 0,
                warehouses: new Map(),
            };
            effect.total += signedQuantity;
            if (transaction.warehouseId !== undefined &&
                transaction.warehouseId !== null) {
                const warehouseId = Number(transaction.warehouseId);
                const warehouseQuantity = effect.warehouses.get(warehouseId) ?? 0;
                effect.warehouses.set(warehouseId, warehouseQuantity + signedQuantity);
            }
            effects.set(itemId, effect);
        }
        return effects;
    }
    getNetStockEffects(newEffects, oldEffects) {
        const netEffects = new Map();
        const itemIds = new Set([...newEffects.keys(), ...oldEffects.keys()]);
        for (const itemId of itemIds) {
            const newEffect = newEffects.get(itemId);
            const oldEffect = oldEffects.get(itemId);
            const total = (newEffect?.total ?? 0) - (oldEffect?.total ?? 0);
            const warehouses = new Map();
            const warehouseIds = new Set([
                ...(newEffect?.warehouses.keys() ?? []),
                ...(oldEffect?.warehouses.keys() ?? []),
            ]);
            for (const warehouseId of warehouseIds) {
                const quantity = (newEffect?.warehouses.get(warehouseId) ?? 0) -
                    (oldEffect?.warehouses.get(warehouseId) ?? 0);
                if (quantity !== 0) {
                    warehouses.set(warehouseId, quantity);
                }
            }
            if (total !== 0 || warehouses.size) {
                netEffects.set(itemId, { total, warehouses });
            }
        }
        return netEffects;
    }
    reverseStockEffects(effects) {
        const reversedEffects = new Map();
        for (const [itemId, effect] of effects) {
            const warehouses = new Map();
            for (const [warehouseId, quantity] of effect.warehouses) {
                warehouses.set(warehouseId, -quantity);
            }
            reversedEffects.set(itemId, { total: -effect.total, warehouses });
        }
        return reversedEffects;
    }
    async findOldInventoryTransactions(transactions, trx) {
        const references = new Map();
        const oldTransactions = [];
        for (const transaction of transactions) {
            if (!transaction.transactionType || !transaction.transactionId) {
                continue;
            }
            references.set(`${transaction.transactionType}:${transaction.transactionId}`, {
                transactionType: transaction.transactionType,
                transactionId: transaction.transactionId,
            });
        }
        for (const reference of references.values()) {
            let query = this.inventoryTransactionModel()
                .query(trx)
                .where('transactionType', reference.transactionType)
                .where('transactionId', reference.transactionId);
            if (trx) {
                query = query.forUpdate();
            }
            oldTransactions.push(...(await query));
        }
        return oldTransactions;
    }
    async assertEffects(effects, settings, trx) {
        const negativeEffects = new Map();
        const itemIds = [];
        for (const [itemId, effect] of effects) {
            const hasNegativeWarehouseEffect = [...effect.warehouses.values()].some((quantity) => quantity < 0);
            if (effect.total < 0 || hasNegativeWarehouseEffect) {
                negativeEffects.set(itemId, effect);
                itemIds.push(itemId);
            }
        }
        if (!itemIds.length) {
            return;
        }
        let itemsQuery = this.itemModel()
            .query(trx)
            .whereIn('id', itemIds)
            .where('type', 'inventory');
        if (trx) {
            itemsQuery = itemsQuery.forUpdate();
        }
        const items = await itemsQuery;
        const itemsMap = new Map(items.map((item) => [item.id, item]));
        const failures = [];
        const failedItemIds = new Set();
        for (const [itemId, effect] of negativeEffects) {
            const item = itemsMap.get(itemId);
            if (!item) {
                continue;
            }
            const availableQuantity = this.toNumber(item.quantityOnHand);
            const projectedQuantity = this.roundQuantity(availableQuantity + effect.total);
            if (effect.total < 0 && projectedQuantity < 0) {
                failures.push({
                    itemId,
                    itemName: item.name,
                    availableQuantity: this.roundQuantity(availableQuantity),
                    requestedQuantity: this.roundQuantity(-effect.total),
                });
                failedItemIds.add(itemId);
            }
        }
        if (this.isWarehousesFeatureEnabled(settings)) {
            const warehouseEffects = new Map();
            for (const [itemId, effect] of negativeEffects) {
                if (failedItemIds.has(itemId)) {
                    continue;
                }
                for (const [warehouseId, quantity] of effect.warehouses) {
                    if (quantity < 0) {
                        warehouseEffects.set(`${itemId}:${warehouseId}`, {
                            itemId,
                            warehouseId,
                            quantity,
                        });
                    }
                }
            }
            if (warehouseEffects.size) {
                const warehouseItemIds = [
                    ...new Set([...warehouseEffects.values()].map((e) => e.itemId)),
                ];
                const warehouseIds = [
                    ...new Set([...warehouseEffects.values()].map((e) => e.warehouseId)),
                ];
                let warehouseQuery = this.itemWarehouseQuantityModel()
                    .query(trx)
                    .whereIn('itemId', warehouseItemIds)
                    .whereIn('warehouseId', warehouseIds);
                if (trx) {
                    warehouseQuery = warehouseQuery.forUpdate();
                }
                const warehouseQuantities = await warehouseQuery;
                const warehouseQuantitiesMap = new Map(warehouseQuantities.map((warehouseQuantity) => [
                    `${warehouseQuantity.itemId}:${warehouseQuantity.warehouseId}`,
                    this.toNumber(warehouseQuantity.quantityOnHand),
                ]));
                for (const effect of warehouseEffects.values()) {
                    const item = itemsMap.get(effect.itemId);
                    const availableQuantity = warehouseQuantitiesMap.get(`${effect.itemId}:${effect.warehouseId}`) ?? 0;
                    const projectedQuantity = this.roundQuantity(availableQuantity + effect.quantity);
                    if (!item || projectedQuantity >= 0) {
                        continue;
                    }
                    failures.push({
                        itemId: effect.itemId,
                        itemName: item.name,
                        availableQuantity: this.roundQuantity(availableQuantity),
                        requestedQuantity: this.roundQuantity(-effect.quantity),
                        warehouseId: effect.warehouseId,
                    });
                }
            }
        }
        if (failures.length) {
            throw new ServiceError_1.ServiceError(InventoryCost_constants_1.ERRORS.INVENTORY_ITEM_INSUFFICIENT_STOCK, 'The transaction would result in negative inventory stock.', { items: failures });
        }
    }
    toNumber(value) {
        const number = Number(value);
        return Number.isFinite(number) ? number : 0;
    }
    roundQuantity(value) {
        return Math.round(value * 1000) / 1000 || 0;
    }
};
exports.InventoryStockGuard = InventoryStockGuard;
exports.InventoryStockGuard = InventoryStockGuard = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(Item_1.Item.name)),
    __param(1, (0, common_1.Inject)(ItemWarehouseQuantity_1.ItemWarehouseQuantity.name)),
    __param(2, (0, common_1.Inject)(InventoryTransaction_1.InventoryTransaction.name)),
    __param(3, (0, common_1.Inject)(Settings_types_1.SETTINGS_PROVIDER)),
    __metadata("design:paramtypes", [Function, Function, Function, Function])
], InventoryStockGuard);
//# sourceMappingURL=InventoryStockGuard.service.js.map