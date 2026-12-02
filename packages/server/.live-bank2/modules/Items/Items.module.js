"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemsModule = void 0;
const common_1 = require("@nestjs/common");
const Item_controller_1 = require("./Item.controller");
const CreateItem_service_1 = require("./CreateItem.service");
const TenancyDB_module_1 = require("../Tenancy/TenancyDB/TenancyDB.module");
const ItemValidator_service_1 = require("./ItemValidator.service");
const DeleteItem_service_1 = require("./DeleteItem.service");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const EditItem_service_1 = require("./EditItem.service");
const InactivateItem_service_1 = require("./InactivateItem.service");
const ActivateItem_service_1 = require("./ActivateItem.service");
const ItemsApplication_service_1 = require("./ItemsApplication.service");
const ItemTransactions_service_1 = require("./ItemTransactions.service");
const GetItem_service_1 = require("./GetItem.service");
const ItemsEntries_service_1 = require("./ItemsEntries.service");
const GetItems_service_1 = require("./GetItems.service");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const InventoryAdjustments_module_1 = require("../InventoryAdjutments/InventoryAdjustments.module");
const ItemsExportable_service_1 = require("./ItemsExportable.service");
const ItemsImportable_service_1 = require("./ItemsImportable.service");
const BulkDeleteItems_service_1 = require("./BulkDeleteItems.service");
const ValidateBulkDeleteItems_service_1 = require("./ValidateBulkDeleteItems.service");
let ItemsModule = class ItemsModule {
};
exports.ItemsModule = ItemsModule;
exports.ItemsModule = ItemsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_1.TenancyModule,
            TenancyDB_module_1.TenancyDatabaseModule,
            DynamicList_module_1.DynamicListModule,
            InventoryAdjustments_module_1.InventoryAdjustmentsModule,
        ],
        controllers: [Item_controller_1.ItemsController],
        providers: [
            ItemValidator_service_1.ItemsValidators,
            CreateItem_service_1.CreateItemService,
            EditItem_service_1.EditItemService,
            InactivateItem_service_1.InactivateItem,
            ActivateItem_service_1.ActivateItemService,
            DeleteItem_service_1.DeleteItemService,
            ItemsApplication_service_1.ItemsApplicationService,
            GetItem_service_1.GetItemService,
            GetItems_service_1.GetItemsService,
            ItemTransactions_service_1.ItemTransactionsService,
            ItemsEntries_service_1.ItemsEntriesService,
            ItemsExportable_service_1.ItemsExportable,
            ItemsImportable_service_1.ItemsImportable,
            BulkDeleteItems_service_1.BulkDeleteItemsService,
            ValidateBulkDeleteItems_service_1.ValidateBulkDeleteItemsService,
        ],
        exports: [ItemsEntries_service_1.ItemsEntriesService, ItemsExportable_service_1.ItemsExportable, ItemsImportable_service_1.ItemsImportable],
    })
], ItemsModule);
//# sourceMappingURL=Items.module.js.map