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
exports.InventoryItemDetailsRepository = void 0;
const objection_1 = require("objection");
const lodash_1 = require("lodash");
const moment = require("moment");
const Item_1 = require("../../../Items/models/Item");
const InventoryTransaction_1 = require("../../../InventoryCost/models/InventoryTransaction");
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const transform_to_map_key_value_1 = require("../../../../utils/transform-to-map-key-value");
const transform_to_map_by_1 = require("../../../../utils/transform-to-map-by");
let InventoryItemDetailsRepository = class InventoryItemDetailsRepository {
    setFilter(filter) {
        this.filter = filter;
    }
    async asyncInit() {
        await this.initItems();
        await this.initOpeningBalanceTransactions();
        await this.initInventoryTransactions();
        await this.initBaseCurrency();
    }
    async initItems() {
        const items = await this.getInventoryItems(this.filter.itemsIds);
        this.items = items;
    }
    async initOpeningBalanceTransactions() {
        const openingBalanceTransactions = await this.getOpeningBalanceTransactions(this.filter);
        this.openingBalanceTransactions = openingBalanceTransactions;
        this.openingBalanceTransactionsByItemId = (0, transform_to_map_key_value_1.transformToMapKeyValue)(openingBalanceTransactions, 'itemId');
    }
    async initInventoryTransactions() {
        const inventoryTransactions = await this.getItemInventoryTransactions(this.filter);
        this.inventoryTransactions = inventoryTransactions;
        this.inventoryTransactionsByItemId = (0, transform_to_map_by_1.transformToMapBy)(inventoryTransactions, 'itemId');
    }
    async initBaseCurrency() {
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        this.baseCurrency = tenantMetadata.baseCurrency;
    }
    async getInventoryItems(itemsIds) {
        return this.itemModel()
            .query()
            .onBuild((q) => {
            q.where('type', 'inventory');
            if (!(0, lodash_1.isEmpty)(itemsIds)) {
                q.whereIn('id', itemsIds);
            }
        });
    }
    async getOpeningBalanceTransactions(filter) {
        const openingBalanceDate = moment(filter.fromDate)
            .subtract(1, 'days')
            .toDate();
        const openingTransactions = this.inventoryTransactionModel()
            .query()
            .select('*')
            .select((0, objection_1.raw)("IF(`DIRECTION` = 'IN', `QUANTITY`, 0) as 'QUANTITY_IN'"))
            .select((0, objection_1.raw)("IF(`DIRECTION` = 'OUT', `QUANTITY`, 0) as 'QUANTITY_OUT'"))
            .select((0, objection_1.raw)("IF(`DIRECTION` = 'IN', IF(`QUANTITY` IS NULL, `RATE`, `QUANTITY` * `RATE`), 0) as 'VALUE_IN'"))
            .select((0, objection_1.raw)("IF(`DIRECTION` = 'OUT', IF(`QUANTITY` IS NULL, `RATE`, `QUANTITY` * `RATE`), 0) as 'VALUE_OUT'"))
            .modify('filterDateRange', null, openingBalanceDate)
            .orderBy('date', 'ASC')
            .as('inventory_transactions');
        if (!(0, lodash_1.isEmpty)(filter.warehousesIds)) {
            openingTransactions.modify('filterByWarehouses', filter.warehousesIds);
        }
        if (!(0, lodash_1.isEmpty)(filter.branchesIds)) {
            openingTransactions.modify('filterByBranches', filter.branchesIds);
        }
        const openingBalanceTransactions = await this.inventoryTransactionModel()
            .query()
            .from(openingTransactions)
            .select('itemId')
            .select((0, objection_1.raw)('SUM(`QUANTITY_IN` - `QUANTITY_OUT`) AS `QUANTITY`'))
            .select((0, objection_1.raw)('SUM(`VALUE_IN` - `VALUE_OUT`) AS `VALUE`'))
            .groupBy('itemId')
            .sum('rate as rate')
            .sum('quantityIn as quantityIn')
            .sum('quantityOut as quantityOut')
            .sum('valueIn as valueIn')
            .sum('valueOut as valueOut')
            .withGraphFetched('itemCostAggregated');
        return openingBalanceTransactions;
    }
    async getItemInventoryTransactions(filter) {
        const inventoryTransactions = this.inventoryTransactionModel()
            .query()
            .modify('filterDateRange', filter.fromDate, filter.toDate)
            .orderBy('date', 'ASC')
            .withGraphFetched('meta')
            .withGraphFetched('costLotAggregated');
        if (!(0, lodash_1.isEmpty)(filter.branchesIds)) {
            inventoryTransactions.modify('filterByBranches', filter.branchesIds);
        }
        if (!(0, lodash_1.isEmpty)(filter.warehousesIds)) {
            inventoryTransactions.modify('filterByWarehouses', filter.warehousesIds);
        }
        return inventoryTransactions;
    }
};
exports.InventoryItemDetailsRepository = InventoryItemDetailsRepository;
__decorate([
    (0, common_1.Inject)(Item_1.Item.name),
    __metadata("design:type", Function)
], InventoryItemDetailsRepository.prototype, "itemModel", void 0);
__decorate([
    (0, common_1.Inject)(InventoryTransaction_1.InventoryTransaction.name),
    __metadata("design:type", Function)
], InventoryItemDetailsRepository.prototype, "inventoryTransactionModel", void 0);
__decorate([
    (0, common_1.Inject)(TenancyContext_service_1.TenancyContext),
    __metadata("design:type", TenancyContext_service_1.TenancyContext)
], InventoryItemDetailsRepository.prototype, "tenancyContext", void 0);
exports.InventoryItemDetailsRepository = InventoryItemDetailsRepository = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.TRANSIENT })
], InventoryItemDetailsRepository);
//# sourceMappingURL=InventoryItemDetailsRepository.js.map