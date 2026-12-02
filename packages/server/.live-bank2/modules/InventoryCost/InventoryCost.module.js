"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryCostModule = void 0;
const common_1 = require("@nestjs/common");
const InventoryCostGLStorage_service_1 = require("./commands/InventoryCostGLStorage.service");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const InventoryCostLotTracker_1 = require("./models/InventoryCostLotTracker");
const InventoryTransaction_1 = require("./models/InventoryTransaction");
const InventoryCostGLBeforeWriteSubscriber_1 = require("./subscribers/InventoryCostGLBeforeWriteSubscriber");
const InventoryItemsQuantitySync_service_1 = require("./commands/InventoryItemsQuantitySync.service");
const InventoryTransactions_service_1 = require("./commands/InventoryTransactions.service");
const InventoryStockGuard_service_1 = require("./commands/InventoryStockGuard.service");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const InventoryComputeCost_service_1 = require("./commands/InventoryComputeCost.service");
const InventoryCostApplication_1 = require("./InventoryCostApplication");
const StoreInventortyLotsCost_service_1 = require("./commands/StoreInventortyLotsCost.service");
const ComputeItemCost_processor_1 = require("./processors/ComputeItemCost.processor");
const WriteInventoryTransactionsGLEntries_processor_1 = require("./processors/WriteInventoryTransactionsGLEntries.processor");
const InventoryCost_types_1 = require("./types/InventoryCost.types");
const nestjs_1 = require("@bull-board/nestjs");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const bullmq_1 = require("@nestjs/bullmq");
const InventoryAverageCostMethod_service_1 = require("./commands/InventoryAverageCostMethod.service");
const InventoryCosts_service_1 = require("./commands/InventoryCosts.service");
const InventoryItemOpeningAvgCost_service_1 = require("./commands/InventoryItemOpeningAvgCost.service");
const InventoryCost_subscriber_1 = require("./subscribers/InventoryCost.subscriber");
const SaleInvoices_module_1 = require("../SaleInvoices/SaleInvoices.module");
const Import_module_1 = require("../Import/Import.module");
const GetItemsInventoryValuationList_service_1 = require("./queries/GetItemsInventoryValuationList.service");
const InventoryCost_controller_1 = require("./InventoryCost.controller");
const models = [
    (0, Tenancy_module_1.RegisterTenancyModel)(InventoryCostLotTracker_1.InventoryCostLotTracker),
    (0, Tenancy_module_1.RegisterTenancyModel)(InventoryTransaction_1.InventoryTransaction),
];
let InventoryCostModule = class InventoryCostModule {
};
exports.InventoryCostModule = InventoryCostModule;
exports.InventoryCostModule = InventoryCostModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Ledger_module_1.LedgerModule,
            ...models,
            bullmq_1.BullModule.registerQueue({ name: InventoryCost_types_1.ComputeItemCostQueue }),
            bullmq_1.BullModule.registerQueue({
                name: InventoryCost_types_1.WriteInventoryTransactionsGLEntriesQueue,
            }),
            nestjs_1.BullBoardModule.forFeature({
                name: InventoryCost_types_1.ComputeItemCostQueue,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
            nestjs_1.BullBoardModule.forFeature({
                name: InventoryCost_types_1.WriteInventoryTransactionsGLEntriesQueue,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
            (0, common_1.forwardRef)(() => SaleInvoices_module_1.SaleInvoicesModule),
            Import_module_1.ImportModule,
        ],
        providers: [
            InventoryCostGLBeforeWriteSubscriber_1.InventoryCostGLBeforeWriteSubscriber,
            InventoryCostGLStorage_service_1.InventoryCostGLStorage,
            InventoryItemsQuantitySync_service_1.InventoryItemsQuantitySyncService,
            InventoryTransactions_service_1.InventoryTransactionsService,
            InventoryStockGuard_service_1.InventoryStockGuard,
            InventoryComputeCost_service_1.InventoryComputeCostService,
            InventoryCostApplication_1.InventoryCostApplication,
            StoreInventortyLotsCost_service_1.StoreInventoryLotsCostService,
            ComputeItemCost_processor_1.ComputeItemCostProcessor,
            WriteInventoryTransactionsGLEntries_processor_1.WriteInventoryTransactionsGLEntriesProcessor,
            InventoryAverageCostMethod_service_1.InventoryAverageCostMethodService,
            InventoryCosts_service_1.InventoryItemCostService,
            InventoryItemOpeningAvgCost_service_1.InventoryItemOpeningAvgCostService,
            InventoryCost_subscriber_1.InventoryCostSubscriber,
            GetItemsInventoryValuationList_service_1.GetItemsInventoryValuationListService,
        ],
        exports: [
            ...models,
            InventoryTransactions_service_1.InventoryTransactionsService,
            InventoryCosts_service_1.InventoryItemCostService,
            InventoryComputeCost_service_1.InventoryComputeCostService,
        ],
        controllers: [InventoryCost_controller_1.InventoryCostController],
    })
], InventoryCostModule);
//# sourceMappingURL=InventoryCost.module.js.map