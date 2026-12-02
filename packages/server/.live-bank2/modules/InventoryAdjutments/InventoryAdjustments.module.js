"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryAdjustmentsModule = void 0;
const common_1 = require("@nestjs/common");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const InventoryAdjustment_1 = require("./models/InventoryAdjustment");
const InventoryAdjustmentEntry_1 = require("./models/InventoryAdjustmentEntry");
const CreateQuickInventoryAdjustment_service_1 = require("./commands/CreateQuickInventoryAdjustment.service");
const EditQuickInventoryAdjustment_service_1 = require("./commands/EditQuickInventoryAdjustment.service");
const PublishInventoryAdjustment_service_1 = require("./commands/PublishInventoryAdjustment.service");
const GetInventoryAdjustment_service_1 = require("./queries/GetInventoryAdjustment.service");
const GetInventoryAdjustments_service_1 = require("./queries/GetInventoryAdjustments.service");
const DeleteInventoryAdjustment_service_1 = require("./commands/DeleteInventoryAdjustment.service");
const InventoryAdjustmentsApplication_service_1 = require("./InventoryAdjustmentsApplication.service");
const InventoryAdjustments_controller_1 = require("./InventoryAdjustments.controller");
const Branches_module_1 = require("../Branches/Branches.module");
const Warehouses_module_1 = require("../Warehouses/Warehouses.module");
const InventoryAdjustmentGL_subscriber_1 = require("./subscribers/InventoryAdjustmentGL.subscriber");
const InventoryAdjustmentsGLEntries_1 = require("./commands/ledger/InventoryAdjustmentsGLEntries");
const InventoryAdjustmentInventoryTransactionsSubscriber_1 = require("./inventory/InventoryAdjustmentInventoryTransactionsSubscriber");
const InventoryAdjustmentInventoryTransactions_1 = require("./inventory/InventoryAdjustmentInventoryTransactions");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const Tenancy_module_2 = require("../Tenancy/Tenancy.module");
const InventoryCost_module_1 = require("../InventoryCost/InventoryCost.module");
const models = [
    (0, Tenancy_module_1.RegisterTenancyModel)(InventoryAdjustment_1.InventoryAdjustment),
    (0, Tenancy_module_1.RegisterTenancyModel)(InventoryAdjustmentEntry_1.InventoryAdjustmentEntry),
];
let InventoryAdjustmentsModule = class InventoryAdjustmentsModule {
};
exports.InventoryAdjustmentsModule = InventoryAdjustmentsModule;
exports.InventoryAdjustmentsModule = InventoryAdjustmentsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_2.TenancyModule,
            Branches_module_1.BranchesModule,
            Warehouses_module_1.WarehousesModule,
            Ledger_module_1.LedgerModule,
            DynamicList_module_1.DynamicListModule,
            InventoryCost_module_1.InventoryCostModule,
            ...models,
        ],
        controllers: [InventoryAdjustments_controller_1.InventoryAdjustmentsController],
        providers: [
            CreateQuickInventoryAdjustment_service_1.CreateQuickInventoryAdjustmentService,
            EditQuickInventoryAdjustment_service_1.EditQuickInventoryAdjustmentService,
            PublishInventoryAdjustment_service_1.PublishInventoryAdjustmentService,
            GetInventoryAdjustments_service_1.GetInventoryAdjustmentsService,
            GetInventoryAdjustment_service_1.GetInventoryAdjustmentService,
            DeleteInventoryAdjustment_service_1.DeleteInventoryAdjustmentService,
            InventoryAdjustmentsApplication_service_1.InventoryAdjustmentsApplicationService,
            InventoryAdjustmentGL_subscriber_1.InventoryAdjustmentsGLSubscriber,
            InventoryAdjustmentsGLEntries_1.InventoryAdjustmentsGLEntries,
            InventoryAdjustmentInventoryTransactionsSubscriber_1.InventoryAdjustmentInventoryTransactionsSubscriber,
            InventoryAdjustmentInventoryTransactions_1.InventoryAdjustmentInventoryTransactions,
        ],
        exports: [...models],
    })
], InventoryAdjustmentsModule);
//# sourceMappingURL=InventoryAdjustments.module.js.map