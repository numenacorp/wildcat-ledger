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
exports.PurchasesByItemsService = void 0;
const common_1 = require("@nestjs/common");
const PurchasesByItems_1 = require("./PurchasesByItems");
const PurchasesByItemsMeta_1 = require("./PurchasesByItemsMeta");
const event_emitter_1 = require("@nestjs/event-emitter");
const InventoryTransaction_1 = require("../../../InventoryCost/models/InventoryTransaction");
const Item_1 = require("../../../Items/models/Item");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const events_1 = require("../../../../common/events/events");
const utils_1 = require("./utils");
let PurchasesByItemsService = class PurchasesByItemsService {
    constructor(purchasesByItemsMeta, eventPublisher, tenancyContext, inventoryTransactionModel, itemModel) {
        this.purchasesByItemsMeta = purchasesByItemsMeta;
        this.eventPublisher = eventPublisher;
        this.tenancyContext = tenancyContext;
        this.inventoryTransactionModel = inventoryTransactionModel;
        this.itemModel = itemModel;
    }
    async purchasesByItems(query) {
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const filter = {
            ...(0, utils_1.getPurchasesByItemsDefaultQuery)(),
            ...query,
        };
        const inventoryItems = await this.itemModel()
            .query()
            .onBuild((q) => {
            q.where('type', 'inventory');
            if (filter.itemsIds.length > 0) {
                q.whereIn('id', filter.itemsIds);
            }
        });
        const inventoryItemsIds = inventoryItems.map((item) => item.id);
        const inventoryTransactions = await this.inventoryTransactionModel()
            .query()
            .onBuild((builder) => {
            builder.modify('itemsTotals');
            builder.modify('INDirection');
            builder.whereIn('itemId', inventoryItemsIds);
            builder.modify('filterDateRange', filter.fromDate, filter.toDate);
        });
        const meta = await this.purchasesByItemsMeta.meta(query);
        const purchasesByItemsInstance = new PurchasesByItems_1.PurchasesByItems(filter, inventoryItems, inventoryTransactions, {
            baseCurrency: tenantMetadata.baseCurrency,
            dateFormat: meta.dateFormat,
        });
        const purchasesByItemsData = purchasesByItemsInstance.reportData();
        await this.eventPublisher.emitAsync(events_1.events.reports.onPurchasesByItemViewed, {
            query,
        });
        return {
            data: purchasesByItemsData,
            query: filter,
            meta,
        };
    }
};
exports.PurchasesByItemsService = PurchasesByItemsService;
exports.PurchasesByItemsService = PurchasesByItemsService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(InventoryTransaction_1.InventoryTransaction.name)),
    __param(4, (0, common_1.Inject)(Item_1.Item.name)),
    __metadata("design:paramtypes", [PurchasesByItemsMeta_1.PurchasesByItemsMeta,
        event_emitter_1.EventEmitter2,
        TenancyContext_service_1.TenancyContext, Function, Function])
], PurchasesByItemsService);
//# sourceMappingURL=PurchasesByItems.service.js.map