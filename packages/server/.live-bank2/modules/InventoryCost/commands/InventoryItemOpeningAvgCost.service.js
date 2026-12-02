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
exports.InventoryItemOpeningAvgCostService = void 0;
const common_1 = require("@nestjs/common");
const InventoryCostLotTracker_1 = require("../models/InventoryCostLotTracker");
let InventoryItemOpeningAvgCostService = class InventoryItemOpeningAvgCostService {
    constructor(inventoryCostLotTrackerModel) {
        this.inventoryCostLotTrackerModel = inventoryCostLotTrackerModel;
    }
    async getOpeningAverageCost(closingDate, itemId) {
        const commonBuilder = (builder) => {
            if (closingDate) {
                builder.where('date', '<', closingDate);
            }
            builder.where('item_id', itemId);
            builder.sum('rate as rate');
            builder.sum('quantity as quantity');
            builder.sum('cost as cost');
            builder.first();
        };
        const inInvSumationOper = this.inventoryCostLotTrackerModel()
            .query()
            .onBuild(commonBuilder)
            .where('direction', 'IN');
        const outInvSumationOper = this.inventoryCostLotTrackerModel()
            .query()
            .onBuild(commonBuilder)
            .where('direction', 'OUT');
        const [inInvSumation, outInvSumation] = (await Promise.all([
            inInvSumationOper,
            outInvSumationOper,
        ]));
        return this.computeItemAverageCost(inInvSumation?.cost || 0, inInvSumation?.quantity || 0, outInvSumation?.cost || 0, outInvSumation?.quantity || 0);
    }
    computeItemAverageCost(totalCostIn, totalQuantityIn, totalCostOut, totalQuantityOut) {
        const openingCost = totalCostIn - totalCostOut;
        const openingQuantity = totalQuantityIn - totalQuantityOut;
        const averageCost = openingQuantity ? openingCost / openingQuantity : 0;
        return { averageCost, openingCost, openingQuantity };
    }
};
exports.InventoryItemOpeningAvgCostService = InventoryItemOpeningAvgCostService;
exports.InventoryItemOpeningAvgCostService = InventoryItemOpeningAvgCostService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(InventoryCostLotTracker_1.InventoryCostLotTracker.name)),
    __metadata("design:paramtypes", [Function])
], InventoryItemOpeningAvgCostService);
//# sourceMappingURL=InventoryItemOpeningAvgCost.service.js.map