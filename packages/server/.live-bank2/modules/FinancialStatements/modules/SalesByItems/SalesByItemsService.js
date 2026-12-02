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
exports.SalesByItemsReportService = void 0;
const SalesByItemsMeta_1 = require("./SalesByItemsMeta");
const utils_1 = require("./utils");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const Item_1 = require("../../../Items/models/Item");
const InventoryTransaction_1 = require("../../../InventoryCost/models/InventoryTransaction");
const events_1 = require("../../../../common/events/events");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const SalesByItems_1 = require("./SalesByItems");
let SalesByItemsReportService = class SalesByItemsReportService {
    constructor(salesByItemsMeta, eventPublisher, tenancyContext, itemModel, inventoryTransactionModel) {
        this.salesByItemsMeta = salesByItemsMeta;
        this.eventPublisher = eventPublisher;
        this.tenancyContext = tenancyContext;
        this.itemModel = itemModel;
        this.inventoryTransactionModel = inventoryTransactionModel;
    }
    async salesByItems(query) {
        const filter = {
            ...(0, utils_1.getSalesByItemsDefaultQuery)(),
            ...query,
        };
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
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
            builder.modify('OUTDirection');
            builder.whereIn('itemId', inventoryItemsIds);
            builder.modify('filterDateRange', filter.fromDate, filter.toDate);
        });
        const meta = await this.salesByItemsMeta.meta(query);
        const sheet = new SalesByItems_1.SalesByItemsReport(filter, inventoryItems, inventoryTransactions, {
            baseCurrency: tenantMetadata.baseCurrency,
            dateFormat: meta.dateFormat,
        });
        const salesByItemsData = sheet.reportData();
        await this.eventPublisher.emitAsync(events_1.events.reports.onSalesByItemViewed, {
            query,
        });
        return {
            data: salesByItemsData,
            query: filter,
            meta,
        };
    }
};
exports.SalesByItemsReportService = SalesByItemsReportService;
exports.SalesByItemsReportService = SalesByItemsReportService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(Item_1.Item.name)),
    __param(4, (0, common_1.Inject)(InventoryTransaction_1.InventoryTransaction.name)),
    __metadata("design:paramtypes", [SalesByItemsMeta_1.SalesByItemsMeta,
        event_emitter_1.EventEmitter2,
        TenancyContext_service_1.TenancyContext, Function, Function])
], SalesByItemsReportService);
//# sourceMappingURL=SalesByItemsService.js.map