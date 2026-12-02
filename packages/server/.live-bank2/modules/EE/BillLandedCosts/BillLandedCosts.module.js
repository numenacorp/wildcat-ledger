"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillLandedCostsModule = void 0;
const common_1 = require("@nestjs/common");
const TransactionLandedCostEntries_service_1 = require("./TransactionLandedCostEntries.service");
const AllocateLandedCost_service_1 = require("./commands/AllocateLandedCost.service");
const LandedCostGLEntries_subscriber_1 = require("./commands/LandedCostGLEntries.subscriber");
const LandedCostGLEntries_service_1 = require("./commands/LandedCostGLEntries.service");
const LandedCostSyncCostTransactions_service_1 = require("./commands/LandedCostSyncCostTransactions.service");
const Ledger_module_1 = require("../../Ledger/Ledger.module");
const LandedCostSyncCostTransactions_subscriber_1 = require("./commands/LandedCostSyncCostTransactions.subscriber");
const LandedCostInventoryTransactions_subscriber_1 = require("./commands/LandedCostInventoryTransactions.subscriber");
const BillAllocatedLandedCostTransactions_service_1 = require("./commands/BillAllocatedLandedCostTransactions.service");
const LandedCost_controller_1 = require("./LandedCost.controller");
const RevertAllocatedLandedCost_service_1 = require("./commands/RevertAllocatedLandedCost.service");
const LandedCostTransactions_service_1 = require("./commands/LandedCostTransactions.service");
const LandedCostInventoryTransactions_service_1 = require("./commands/LandedCostInventoryTransactions.service");
const InventoryCost_module_1 = require("../../InventoryCost/InventoryCost.module");
const TransctionLandedCost_service_1 = require("./commands/TransctionLandedCost.service");
const ExpenseLandedCost_service_1 = require("./commands/ExpenseLandedCost.service");
const BillLandedCost_service_1 = require("./commands/BillLandedCost.service");
const Features_module_1 = require("../../Features/Features.module");
const LandedCostFeatureGuard_1 = require("./LandedCostFeatureGuard");
const Tenancy_module_1 = require("../../Tenancy/TenancyModels/Tenancy.module");
const BillLandedCostsIntegration_module_1 = require("../../Bills/integrations/BillLandedCostsIntegration.module");
const LandedCostsBridge_provider_1 = require("./LandedCostsBridge.provider");
const BillLandedCost_1 = require("./models/BillLandedCost");
const BillLandedCostEntry_1 = require("./models/BillLandedCostEntry");
const models = [
    (0, Tenancy_module_1.RegisterTenancyModel)(BillLandedCost_1.BillLandedCost),
    (0, Tenancy_module_1.RegisterTenancyModel)(BillLandedCostEntry_1.BillLandedCostEntry),
];
let BillLandedCostsModule = class BillLandedCostsModule {
};
exports.BillLandedCostsModule = BillLandedCostsModule;
exports.BillLandedCostsModule = BillLandedCostsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            ...models,
            (0, common_1.forwardRef)(() => InventoryCost_module_1.InventoryCostModule),
            Ledger_module_1.LedgerModule,
            Features_module_1.FeaturesModule,
            BillLandedCostsIntegration_module_1.BillLandedCostsIntegrationModule,
        ],
        providers: [
            AllocateLandedCost_service_1.AllocateLandedCostService,
            TransactionLandedCostEntries_service_1.TransactionLandedCostEntriesService,
            BillAllocatedLandedCostTransactions_service_1.BillAllocatedLandedCostTransactions,
            LandedCostGLEntries_service_1.LandedCostGLEntriesService,
            TransctionLandedCost_service_1.TransactionLandedCost,
            BillLandedCost_service_1.BillLandedCost,
            ExpenseLandedCost_service_1.ExpenseLandedCost,
            LandedCostSyncCostTransactions_service_1.LandedCostSyncCostTransactions,
            RevertAllocatedLandedCost_service_1.RevertAllocatedLandedCost,
            LandedCostInventoryTransactions_service_1.LandedCostInventoryTransactions,
            LandedCostTransactions_service_1.LandedCostTranasctions,
            LandedCostGLEntries_subscriber_1.LandedCostGLEntriesSubscriber,
            LandedCostInventoryTransactions_subscriber_1.LandedCostInventoryTransactionsSubscriber,
            LandedCostSyncCostTransactions_subscriber_1.LandedCostSyncCostTransactionsSubscriber,
            LandedCostFeatureGuard_1.LandedCostFeatureGuard,
            LandedCostsBridge_provider_1.LandedCostsBridgeProvider,
        ],
        controllers: [LandedCost_controller_1.BillAllocateLandedCostController],
    })
], BillLandedCostsModule);
//# sourceMappingURL=BillLandedCosts.module.js.map