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
exports.LandedCostsBridgeProvider = void 0;
const common_1 = require("@nestjs/common");
const BillLandedCostsBridge_1 = require("../../Bills/integrations/BillLandedCostsBridge");
const Item_1 = require("../../Items/models/Item");
const ServiceError_1 = require("../../Items/ServiceError");
const transform_to_key_1 = require("../../../utils/transform-to-key");
const BillLandedCost_1 = require("./models/BillLandedCost");
const TransactionLandedCostEntries_service_1 = require("./TransactionLandedCostEntries.service");
const utils_1 = require("./utils");
let LandedCostsBridgeProvider = class LandedCostsBridgeProvider {
    constructor(bridge, transactionLandedCostEntries, billLandedCostModel, itemModel) {
        this.bridge = bridge;
        this.transactionLandedCostEntries = transactionLandedCostEntries;
        this.billLandedCostModel = billLandedCostModel;
        this.itemModel = itemModel;
    }
    onModuleInit() {
        this.bridge.register(this);
    }
    async validateBillHasNoLandedCosts(billId, trx) {
        const billLandedCosts = await this.billLandedCostModel()
            .query(trx)
            .where('billId', billId);
        if (billLandedCosts.length > 0) {
            throw new ServiceError_1.ServiceError(utils_1.ERRORS.BILL_HAS_ASSOCIATED_LANDED_COSTS);
        }
    }
    async validateBillEntries(entries) {
        const entriesItemsIds = entries.map((e) => e.itemId);
        const entriesItems = await this.itemModel()
            .query()
            .whereIn('id', entriesItemsIds);
        const entriesItemsById = (0, transform_to_key_1.transformToMap)(entriesItems, 'id');
        const nonInventoryHasCost = entries.filter((entry) => {
            const item = entriesItemsById.get(entry.itemId);
            return entry.landedCost && item.type !== 'inventory';
        });
        if (nonInventoryHasCost.length > 0) {
            throw new ServiceError_1.ServiceError(utils_1.ERRORS.LANDED_COST_ENTRIES_SHOULD_BE_INVENTORY_ITEMS);
        }
    }
    validateBillEditEntries(oldEntries, newEntries) {
        this.transactionLandedCostEntries.validateLandedCostEntriesNotDeleted(oldEntries, newEntries);
        this.transactionLandedCostEntries.validateLocatedCostEntriesSmallerThanNewEntries(oldEntries, newEntries);
    }
    async getItemAllocatedCosts(billId, trx) {
        const landedCosts = await this.billLandedCostModel()
            .query(trx)
            .where('billId', billId)
            .withGraphFetched('allocateEntries');
        const allocatedCostsMap = new Map();
        landedCosts.forEach((landedCost) => {
            landedCost.allocateEntries.forEach((entry) => {
                const allocatedCost = allocatedCostsMap.get(entry.entryId) ?? 0;
                allocatedCostsMap.set(entry.entryId, allocatedCost + entry.cost);
            });
        });
        return [...allocatedCostsMap.entries()].map(([entryId, amount]) => ({
            entryId,
            amount,
        }));
    }
    async getLandedCostLedgerEntries(billId, trx) {
        const landedCosts = await this.billLandedCostModel()
            .query(trx)
            .where('billId', billId);
        return landedCosts.map((landedCost) => ({
            amount: landedCost.amount,
            costAccountId: landedCost.costAccountId,
        }));
    }
};
exports.LandedCostsBridgeProvider = LandedCostsBridgeProvider;
exports.LandedCostsBridgeProvider = LandedCostsBridgeProvider = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(BillLandedCost_1.BillLandedCost.name)),
    __param(3, (0, common_1.Inject)(Item_1.Item.name)),
    __metadata("design:paramtypes", [BillLandedCostsBridge_1.BillLandedCostsBridge,
        TransactionLandedCostEntries_service_1.TransactionLandedCostEntriesService, Function, Function])
], LandedCostsBridgeProvider);
//# sourceMappingURL=LandedCostsBridge.provider.js.map