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
exports.InventoryAverageCostMethodService = void 0;
const InventoryTransaction_1 = require("../models/InventoryTransaction");
const InventoryItemOpeningAvgCost_service_1 = require("./InventoryItemOpeningAvgCost.service");
const common_1 = require("@nestjs/common");
const InventoryAverageCostMethod_1 = require("./InventoryAverageCostMethod");
const StoreInventortyLotsCost_service_1 = require("./StoreInventortyLotsCost.service");
let InventoryAverageCostMethodService = class InventoryAverageCostMethodService {
    constructor(itemOpeningAvgCostService, storeInventoryLotsCostService, inventoryTransactionModel) {
        this.itemOpeningAvgCostService = itemOpeningAvgCostService;
        this.storeInventoryLotsCostService = storeInventoryLotsCostService;
        this.inventoryTransactionModel = inventoryTransactionModel;
    }
    async getInventoryCostLots(startingDate, itemId, openingQuantity, openingCost) {
        const afterInvTransactions = await this.inventoryTransactionModel()
            .query()
            .modify('filterDateRange', startingDate)
            .orderBy('date', 'ASC')
            .orderByRaw("FIELD(direction, 'IN', 'OUT')")
            .orderBy('createdAt', 'ASC')
            .where('item_id', itemId)
            .withGraphFetched('item');
        const avgCostTracker = new InventoryAverageCostMethod_1.InventoryAverageCostMethod();
        return avgCostTracker.trackingCostTransactions(afterInvTransactions, openingQuantity, openingCost);
    }
    async computeItemCost(startingDate, itemId, trx) {
        const { openingQuantity, openingCost } = await this.itemOpeningAvgCostService.getOpeningAverageCost(startingDate, itemId);
        const inventoryCostLots = await this.getInventoryCostLots(startingDate, itemId, openingQuantity, openingCost);
        await this.storeInventoryLotsCostService.revertInventoryCostLotTransactions(startingDate, itemId, trx);
        await this.storeInventoryLotsCostService.storeInventoryLotsCost(inventoryCostLots, trx);
    }
};
exports.InventoryAverageCostMethodService = InventoryAverageCostMethodService;
exports.InventoryAverageCostMethodService = InventoryAverageCostMethodService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(InventoryTransaction_1.InventoryTransaction.name)),
    __metadata("design:paramtypes", [InventoryItemOpeningAvgCost_service_1.InventoryItemOpeningAvgCostService,
        StoreInventortyLotsCost_service_1.StoreInventoryLotsCostService, Function])
], InventoryAverageCostMethodService);
//# sourceMappingURL=InventoryAverageCostMethod.service.js.map