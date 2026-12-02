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
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryValuationSheetRepository = void 0;
const lodash_1 = require("lodash");
const common_1 = require("@nestjs/common");
const InventoryCostLotTracker_1 = require("../../../InventoryCost/models/InventoryCostLotTracker");
const Item_1 = require("../../../Items/models/Item");
const transform_to_key_1 = require("../../../../utils/transform-to-key");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
let InventoryValuationSheetRepository = class InventoryValuationSheetRepository {
    setFilter(filter) {
        this.filter = filter;
    }
    async asyncInit() {
        await this.asyncItems();
        await this.asyncCostLotsTransactions();
        await this.asyncBaseCurrency();
    }
    async asyncBaseCurrency() {
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        this.baseCurrency = tenantMetadata.baseCurrency;
    }
    async asyncItems() {
        const inventoryItems = await this.itemModel()
            .query()
            .onBuild((q) => {
            q.where('type', 'inventory');
            if (this.filter.itemsIds.length > 0) {
                q.whereIn('id', this.filter.itemsIds);
            }
        });
        this.inventoryItems = inventoryItems;
    }
    async asyncCostLotsTransactions() {
        const inventoryItemsIds = this.inventoryItems.map((item) => item.id);
        const commonQuery = (builder) => {
            builder.whereIn('item_id', inventoryItemsIds);
            builder.sum('rate as rate');
            builder.sum('quantity as quantity');
            builder.sum('cost as cost');
            builder.select('itemId');
            builder.groupBy('itemId');
            if (this.filter.asDate) {
                builder.modify('filterDateRange', null, this.filter.asDate);
            }
            if (!(0, lodash_1.isEmpty)(this.filter.branchesIds)) {
                builder.modify('filterByBranches', this.filter.branchesIds);
            }
            if (!(0, lodash_1.isEmpty)(this.filter.warehousesIds)) {
                builder.modify('filterByWarehouses', this.filter.warehousesIds);
            }
        };
        const INTransactions = await this.inventoryCostLotTracker()
            .query()
            .onBuild(commonQuery)
            .where('direction', 'IN');
        const OUTTransactions = await this.inventoryCostLotTracker()
            .query()
            .onBuild(commonQuery)
            .where('direction', 'OUT');
        this.INTransactions = INTransactions;
        this.OUTTransactions = OUTTransactions;
        this.INInventoryCostLots = (0, transform_to_key_1.transformToMap)(INTransactions, 'itemId');
        this.OUTInventoryCostLots = (0, transform_to_key_1.transformToMap)(OUTTransactions, 'itemId');
    }
};
exports.InventoryValuationSheetRepository = InventoryValuationSheetRepository;
__decorate([
    (0, common_1.Inject)(TenancyContext_service_1.TenancyContext),
    __metadata("design:type", TenancyContext_service_1.TenancyContext)
], InventoryValuationSheetRepository.prototype, "tenancyContext", void 0);
__decorate([
    (0, common_1.Inject)(InventoryCostLotTracker_1.InventoryCostLotTracker.name),
    __metadata("design:type", Function)
], InventoryValuationSheetRepository.prototype, "inventoryCostLotTracker", void 0);
__decorate([
    (0, common_1.Inject)(Item_1.Item.name),
    __metadata("design:type", Function)
], InventoryValuationSheetRepository.prototype, "itemModel", void 0);
exports.InventoryValuationSheetRepository = InventoryValuationSheetRepository = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.TRANSIENT })
], InventoryValuationSheetRepository);
//# sourceMappingURL=InventoryValuationSheetRepository.js.map