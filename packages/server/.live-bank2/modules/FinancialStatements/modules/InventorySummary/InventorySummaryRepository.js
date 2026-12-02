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
exports.InventorySummaryRepository = void 0;
const objection_1 = require("objection");
const lodash_1 = require("lodash");
const moment = require("moment");
const common_1 = require("@nestjs/common");
const Item_1 = require("../../../Items/models/Item");
const InventoryTransaction_1 = require("../../../InventoryCost/models/InventoryTransaction");
let InventorySummaryRepository = class InventorySummaryRepository {
    constructor() {
        this.openingStockByItemId = new Map();
        this.periodTotalsByItemId = new Map();
    }
    setFilter(filter) {
        this.filter = filter;
    }
    async asyncInit() {
        await this.initItems();
        await this.initOpeningStock();
        await this.initPeriodTotals();
    }
    async initItems() {
        this.items = await this.getInventoryItems(this.filter.itemsIds);
    }
    async initOpeningStock() {
        const rows = await this.getOpeningStock(this.filter);
        this.openingStockByItemId = new Map(rows.map((row) => [row.itemId, this.toNumber(row.quantity)]));
    }
    async initPeriodTotals() {
        const rows = await this.getPeriodTotals(this.filter);
        this.periodTotalsByItemId = new Map(rows.map((row) => [
            row.itemId,
            {
                quantityIn: this.toNumber(row.quantityIn),
                quantityOut: this.toNumber(row.quantityOut),
            },
        ]));
    }
    toNumber(value) {
        const number = Number(value);
        return Number.isFinite(number) ? number : 0;
    }
    async getInventoryItems(itemsIds) {
        return this.itemModel()
            .query()
            .onBuild((query) => {
            query.where('type', 'inventory');
            if (!(0, lodash_1.isEmpty)(itemsIds)) {
                query.whereIn('id', itemsIds);
            }
            query.orderBy('name', 'asc');
        });
    }
    async getOpeningStock(filter) {
        const openingDate = moment(filter.fromDate).subtract(1, 'days').toDate();
        const query = this.inventoryTransactionModel()
            .query()
            .select('itemId')
            .select((0, objection_1.raw)("SUM(IF(`direction` = 'IN', COALESCE(`quantity`, 0), 0) - IF(`direction` = 'OUT', COALESCE(`quantity`, 0), 0)) AS `quantity`"))
            .modify('filterDateRange', null, openingDate)
            .groupBy('itemId');
        this.applyDimensionsFilter(query, filter);
        return query;
    }
    async getPeriodTotals(filter) {
        const query = this.inventoryTransactionModel()
            .query()
            .select('itemId')
            .select((0, objection_1.raw)("SUM(IF(`direction` = 'IN', COALESCE(`quantity`, 0), 0)) AS `quantityIn`"))
            .select((0, objection_1.raw)("SUM(IF(`direction` = 'OUT', COALESCE(`quantity`, 0), 0)) AS `quantityOut`"))
            .modify('filterDateRange', filter.fromDate, filter.toDate)
            .groupBy('itemId');
        this.applyDimensionsFilter(query, filter);
        return query;
    }
    applyDimensionsFilter(query, filter) {
        if (!(0, lodash_1.isEmpty)(filter.warehousesIds)) {
            query.modify('filterByWarehouses', filter.warehousesIds);
        }
        if (!(0, lodash_1.isEmpty)(filter.branchesIds)) {
            query.modify('filterByBranches', filter.branchesIds);
        }
    }
};
exports.InventorySummaryRepository = InventorySummaryRepository;
__decorate([
    (0, common_1.Inject)(Item_1.Item.name),
    __metadata("design:type", Function)
], InventorySummaryRepository.prototype, "itemModel", void 0);
__decorate([
    (0, common_1.Inject)(InventoryTransaction_1.InventoryTransaction.name),
    __metadata("design:type", Function)
], InventorySummaryRepository.prototype, "inventoryTransactionModel", void 0);
exports.InventorySummaryRepository = InventorySummaryRepository = __decorate([
    (0, common_1.Injectable)({ scope: common_1.Scope.TRANSIENT })
], InventorySummaryRepository);
//# sourceMappingURL=InventorySummaryRepository.js.map