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
exports.InventoryItemCostService = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const InventoryCostLotTracker_1 = require("../models/InventoryCostLotTracker");
const Item_1 = require("../../Items/models/Item");
let InventoryItemCostService = class InventoryItemCostService {
    constructor(inventoryCostLotTrackerModel, itemModel) {
        this.inventoryCostLotTrackerModel = inventoryCostLotTrackerModel;
        this.itemModel = itemModel;
        this.getItemsInventoryINAndOutAggregated = (itemsId, date) => {
            const commonBuilder = (builder) => {
                if (date) {
                    builder.where('date', '<', date);
                }
                builder.whereIn('item_id', itemsId);
                builder.sum('rate as rate');
                builder.sum('quantity as quantity');
                builder.sum('cost as cost');
                builder.groupBy('item_id');
                builder.select(['item_id']);
            };
            const INValuationOper = this.inventoryCostLotTrackerModel()
                .query()
                .onBuild(commonBuilder)
                .where('direction', 'IN');
            const OUTValuationOper = this.inventoryCostLotTrackerModel()
                .query()
                .onBuild(commonBuilder)
                .where('direction', 'OUT');
            return Promise.all([OUTValuationOper, INValuationOper]);
        };
        this.getItemsInventoryInOutMap = async (itemsId, date) => {
            const [OUTValuation, INValuation] = await this.getItemsInventoryINAndOutAggregated(itemsId, date);
            const OUTValuationMap = (0, lodash_1.keyBy)(OUTValuation, 'itemId');
            const INValuationMap = (0, lodash_1.keyBy)(INValuation, 'itemId');
            return [OUTValuationMap, INValuationMap];
        };
        this.getItemsInventoryValuation = async (itemsId, date) => {
            const items = await this.itemModel()
                .query()
                .whereIn('id', itemsId)
                .where('type', 'inventory');
            const inventoryItemsIds = items.map((item) => item.id);
            const [OUTValuationMap, INValuationMap] = await this.getItemsInventoryInOutMap(itemsId, date);
            const getItemValuation = (itemId) => this.getItemInventoryMeta(INValuationMap, OUTValuationMap, itemId);
            const itemsValuations = inventoryItemsIds.map((id) => getItemValuation(id));
            const itemsValuationsMap = new Map(itemsValuations.map((i) => [i.itemId, i]));
            return itemsValuationsMap;
        };
    }
    getItemInventoryMeta(INValuationMap, OUTValuationMap, itemId) {
        const INCost = (0, lodash_1.get)(INValuationMap, `[${itemId}].cost`, 0);
        const INQuantity = (0, lodash_1.get)(INValuationMap, `[${itemId}].quantity`, 0);
        const OUTCost = (0, lodash_1.get)(OUTValuationMap, `[${itemId}].cost`, 0);
        const OUTQuantity = (0, lodash_1.get)(OUTValuationMap, `[${itemId}].quantity`, 0);
        const valuation = INCost - OUTCost;
        const quantity = INQuantity - OUTQuantity;
        const average = quantity ? valuation / quantity : 0;
        return { itemId, valuation, quantity, average };
    }
};
exports.InventoryItemCostService = InventoryItemCostService;
exports.InventoryItemCostService = InventoryItemCostService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(InventoryCostLotTracker_1.InventoryCostLotTracker.name)),
    __param(1, (0, common_1.Inject)(Item_1.Item.name)),
    __metadata("design:paramtypes", [Function, Function])
], InventoryItemCostService);
//# sourceMappingURL=InventoryCosts.service.js.map