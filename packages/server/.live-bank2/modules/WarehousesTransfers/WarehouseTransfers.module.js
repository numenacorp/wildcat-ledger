"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarehousesTransfersModule = void 0;
const common_1 = require("@nestjs/common");
const CreateWarehouseTransfer_1 = require("./commands/CreateWarehouseTransfer");
const EditWarehouseTransfer_1 = require("./commands/EditWarehouseTransfer");
const DeleteWarehouseTransfer_1 = require("./commands/DeleteWarehouseTransfer");
const GetWarehouseTransfer_1 = require("./queries/GetWarehouseTransfer");
const GetWarehouseTransfers_1 = require("./queries/GetWarehouseTransfers");
const WarehouseTransferApplication_1 = require("./WarehouseTransferApplication");
const WarehouseTransfers_controller_1 = require("./WarehouseTransfers.controller");
const WarehouseTransferWriteInventoryTransactions_1 = require("./commands/WarehouseTransferWriteInventoryTransactions");
const WarehouseTransferAutoIncrement_1 = require("./commands/WarehouseTransferAutoIncrement");
const WarehouseTransferAutoIncrementSubscriber_1 = require("./susbcribers/WarehouseTransferAutoIncrementSubscriber");
const WarehouseTransferInventoryTransactionsSubscriber_1 = require("./susbcribers/WarehouseTransferInventoryTransactionsSubscriber");
const InitiateWarehouseTransfer_1 = require("./commands/InitiateWarehouseTransfer");
const TransferredWarehouseTransfer_1 = require("./commands/TransferredWarehouseTransfer");
const CommandWarehouseTransfer_1 = require("./commands/CommandWarehouseTransfer");
const Items_module_1 = require("../Items/Items.module");
const InventoryCost_module_1 = require("../InventoryCost/InventoryCost.module");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const WarehouseTransfer_1 = require("./models/WarehouseTransfer");
const WarehouseTransferEntry_1 = require("./models/WarehouseTransferEntry");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const AutoIncrementOrders_module_1 = require("../AutoIncrementOrders/AutoIncrementOrders.module");
const BulkDeleteWarehouseTransfers_service_1 = require("./BulkDeleteWarehouseTransfers.service");
const ValidateBulkDeleteWarehouseTransfers_service_1 = require("./ValidateBulkDeleteWarehouseTransfers.service");
const models = [
    (0, Tenancy_module_1.RegisterTenancyModel)(WarehouseTransfer_1.WarehouseTransfer),
    (0, Tenancy_module_1.RegisterTenancyModel)(WarehouseTransferEntry_1.WarehouseTransferEntry),
];
let WarehousesTransfersModule = class WarehousesTransfersModule {
};
exports.WarehousesTransfersModule = WarehousesTransfersModule;
exports.WarehousesTransfersModule = WarehousesTransfersModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Items_module_1.ItemsModule,
            InventoryCost_module_1.InventoryCostModule,
            DynamicList_module_1.DynamicListModule,
            AutoIncrementOrders_module_1.AutoIncrementOrdersModule,
            ...models,
        ],
        providers: [
            WarehouseTransferApplication_1.WarehouseTransferApplication,
            CreateWarehouseTransfer_1.CreateWarehouseTransfer,
            EditWarehouseTransfer_1.EditWarehouseTransfer,
            DeleteWarehouseTransfer_1.DeleteWarehouseTransfer,
            GetWarehouseTransfer_1.GetWarehouseTransfer,
            GetWarehouseTransfers_1.GetWarehouseTransfers,
            WarehouseTransferWriteInventoryTransactions_1.WarehouseTransferInventoryTransactions,
            WarehouseTransferAutoIncrement_1.WarehouseTransferAutoIncrement,
            WarehouseTransferAutoIncrementSubscriber_1.WarehouseTransferAutoIncrementSubscriber,
            WarehouseTransferInventoryTransactionsSubscriber_1.WarehouseTransferInventoryTransactionsSubscriber,
            TransferredWarehouseTransfer_1.TransferredWarehouseTransfer,
            InitiateWarehouseTransfer_1.InitiateWarehouseTransfer,
            CommandWarehouseTransfer_1.CommandWarehouseTransfer,
            BulkDeleteWarehouseTransfers_service_1.BulkDeleteWarehouseTransfersService,
            ValidateBulkDeleteWarehouseTransfers_service_1.ValidateBulkDeleteWarehouseTransfersService,
        ],
        exports: [...models],
        controllers: [WarehouseTransfers_controller_1.WarehouseTransfersController],
    })
], WarehousesTransfersModule);
//# sourceMappingURL=WarehouseTransfers.module.js.map