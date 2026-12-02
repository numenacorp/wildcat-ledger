"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillsModule = void 0;
const common_1 = require("@nestjs/common");
const Bills_application_1 = require("./Bills.application");
const CreateBill_service_1 = require("./commands/CreateBill.service");
const DeleteBill_service_1 = require("./commands/DeleteBill.service");
const GetBill_1 = require("./queries/GetBill");
const BillDTOTransformer_service_1 = require("./commands/BillDTOTransformer.service");
const EditBill_service_1 = require("./commands/EditBill.service");
const GetDueBills_service_1 = require("./queries/GetDueBills.service");
const OpenBill_service_1 = require("./commands/OpenBill.service");
const BillsValidators_service_1 = require("./commands/BillsValidators.service");
const ItemsEntries_service_1 = require("../Items/ItemsEntries.service");
const BranchTransactionDTOTransform_1 = require("../Branches/integrations/BranchTransactionDTOTransform");
const BranchesSettings_1 = require("../Branches/BranchesSettings");
const WarehouseTransactionDTOTransform_1 = require("../Warehouses/Integrations/WarehouseTransactionDTOTransform");
const WarehousesSettings_1 = require("../Warehouses/WarehousesSettings");
const ItemEntriesTaxTransactions_service_1 = require("../TaxRates/ItemEntriesTaxTransactions.service");
const Features_module_1 = require("../Features/Features.module");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const Bills_controller_1 = require("./Bills.controller");
const BillLandedCostsIntegration_module_1 = require("./integrations/BillLandedCostsIntegration.module");
const BillGLEntriesSubscriber_1 = require("./subscribers/BillGLEntriesSubscriber");
const BillsGLEntries_1 = require("./commands/BillsGLEntries");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const Accounts_module_1 = require("../Accounts/Accounts.module");
const BillWriteInventoryTransactionsSubscriber_1 = require("./subscribers/BillWriteInventoryTransactionsSubscriber");
const BillInventoryTransactions_1 = require("./commands/BillInventoryTransactions");
const GetBills_service_1 = require("./queries/GetBills.service");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const InventoryCost_module_1 = require("../InventoryCost/InventoryCost.module");
const BillsExportable_1 = require("./commands/BillsExportable");
const BillsImportable_1 = require("./commands/BillsImportable");
const GetBillPayments_1 = require("./queries/GetBillPayments");
const BulkDeleteBills_service_1 = require("./BulkDeleteBills.service");
const ValidateBulkDeleteBills_service_1 = require("./ValidateBulkDeleteBills.service");
const Subscription_module_1 = require("../Subscription/Subscription.module");
let BillsModule = class BillsModule {
};
exports.BillsModule = BillsModule;
exports.BillsModule = BillsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_1.TenancyModule,
            Features_module_1.FeaturesModule,
            Subscription_module_1.SubscriptionModule,
            BillLandedCostsIntegration_module_1.BillLandedCostsIntegrationModule,
            Ledger_module_1.LedgerModule,
            Accounts_module_1.AccountsModule,
            DynamicList_module_1.DynamicListModule,
            InventoryCost_module_1.InventoryCostModule,
        ],
        providers: [
            Bills_application_1.BillsApplication,
            BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer,
            WarehouseTransactionDTOTransform_1.WarehouseTransactionDTOTransform,
            WarehousesSettings_1.WarehousesSettings,
            ItemEntriesTaxTransactions_service_1.ItemEntriesTaxTransactions,
            BranchesSettings_1.BranchesSettingsService,
            CreateBill_service_1.CreateBill,
            EditBill_service_1.EditBillService,
            GetDueBills_service_1.GetDueBills,
            OpenBill_service_1.OpenBillService,
            GetBill_1.GetBill,
            GetBills_service_1.GetBillsService,
            DeleteBill_service_1.DeleteBill,
            BillDTOTransformer_service_1.BillDTOTransformer,
            BillsValidators_service_1.BillsValidators,
            BillsGLEntries_1.BillGLEntries,
            ItemsEntries_service_1.ItemsEntriesService,
            BillGLEntriesSubscriber_1.BillGLEntriesSubscriber,
            BillInventoryTransactions_1.BillInventoryTransactions,
            BillWriteInventoryTransactionsSubscriber_1.BillWriteInventoryTransactionsSubscriber,
            BillsExportable_1.BillsExportable,
            BillsImportable_1.BillsImportable,
            GetBillPayments_1.GetBillPaymentTransactionsService,
            BulkDeleteBills_service_1.BulkDeleteBillsService,
            ValidateBulkDeleteBills_service_1.ValidateBulkDeleteBillsService,
        ],
        controllers: [Bills_controller_1.BillsController],
        exports: [BillsExportable_1.BillsExportable, BillsImportable_1.BillsImportable],
    })
], BillsModule);
//# sourceMappingURL=Bills.module.js.map