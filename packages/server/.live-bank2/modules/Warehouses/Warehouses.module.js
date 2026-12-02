"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WarehousesModule = void 0;
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
const TenancyDB_module_1 = require("../Tenancy/TenancyDB/TenancyDB.module");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const CreateWarehouse_service_1 = require("./commands/CreateWarehouse.service");
const EditWarehouse_service_1 = require("./commands/EditWarehouse.service");
const DeleteWarehouse_service_1 = require("./commands/DeleteWarehouse.service");
const Warehouses_controller_1 = require("./Warehouses.controller");
const WarehouseItems_controller_1 = require("./WarehouseItems.controller");
const GetWarehouse_1 = require("./queries/GetWarehouse");
const WarehouseMarkPrimary_service_1 = require("./commands/WarehouseMarkPrimary.service");
const GetWarehouses_1 = require("./queries/GetWarehouses");
const GetItemWarehouses_1 = require("./Items/GetItemWarehouses");
const WarehouseValidator_service_1 = require("./commands/WarehouseValidator.service");
const WarehousesApplication_service_1 = require("./WarehousesApplication.service");
const ActivateWarehouses_service_1 = require("./commands/ActivateWarehouses.service");
const CreateInitialWarehouse_service_1 = require("./commands/CreateInitialWarehouse.service");
const WarehousesSettings_1 = require("./WarehousesSettings");
const WarehouseTransactionDTOTransform_1 = require("./Integrations/WarehouseTransactionDTOTransform");
const BillWarehousesActivateSubscriber_1 = require("./subscribers/Activate/BillWarehousesActivateSubscriber");
const VendorCreditWarehousesActivateSubscriber_1 = require("./subscribers/Activate/VendorCreditWarehousesActivateSubscriber");
const ReceiptWarehousesActivateSubscriber_1 = require("./subscribers/Activate/ReceiptWarehousesActivateSubscriber");
const InvoiceWarehousesActivateSubscriber_1 = require("./subscribers/Activate/InvoiceWarehousesActivateSubscriber");
const CreditNoteWarehousesActivateSubscriber_1 = require("./subscribers/Activate/CreditNoteWarehousesActivateSubscriber");
const InventoryAdjustmentWarehouseValidatorSubscriber_1 = require("./subscribers/Validators/InventoryAdjustment/InventoryAdjustmentWarehouseValidatorSubscriber");
const DeleteItemWarehousesQuantitySubscriber_1 = require("./subscribers/DeleteItemWarehousesQuantitySubscriber");
const EstimateWarehousesActivateSubscriber_1 = require("./subscribers/Activate/EstimateWarehousesActivateSubscriber");
const InventoryTransactionsWarehousesActivateSubscriber_1 = require("./subscribers/Activate/InventoryTransactionsWarehousesActivateSubscriber");
const VendorCreditWarehousesSubscriber_1 = require("./subscribers/Validators/Purchases/VendorCreditWarehousesSubscriber");
const SaleInvoicesWarehousesSubscriber_1 = require("./subscribers/Validators/Sales/SaleInvoicesWarehousesSubscriber");
const SaleEstimateWarehousesSubscriber_1 = require("./subscribers/Validators/Sales/SaleEstimateWarehousesSubscriber");
const SaleReceiptWarehousesSubscriber_1 = require("./subscribers/Validators/Sales/SaleReceiptWarehousesSubscriber");
const CreditNoteWarehousesSubscriber_1 = require("./subscribers/Validators/Sales/CreditNoteWarehousesSubscriber");
const BillWarehousesSubscriber_1 = require("./subscribers/Validators/Purchases/BillWarehousesSubscriber");
const AccountsTransactionsWarehousesSubscribe_1 = require("./AccountsTransactionsWarehousesSubscribe");
const BillWarehousesActivate_1 = require("./Activate/BillWarehousesActivate");
const CreditNoteWarehousesActivate_1 = require("./Activate/CreditNoteWarehousesActivate");
const VendorCreditWarehousesActivate_1 = require("./Activate/VendorCreditWarehousesActivate");
const InvoiceWarehousesActivate_1 = require("./Activate/InvoiceWarehousesActivate");
const ReceiptWarehousesActivate_1 = require("./Activate/ReceiptWarehousesActivate");
const EstimateWarehousesActivate_1 = require("./Activate/EstimateWarehousesActivate");
const InventoryTransactionsWarehousesActivate_1 = require("./Activate/InventoryTransactionsWarehousesActivate");
const ActivateWarehousesSubscriber_1 = require("./ActivateWarehousesSubscriber");
const UpdateInventoryTransactionsWithWarehouse_1 = require("./UpdateInventoryTransactionsWithWarehouse");
const CreateInitialWarehousesitemsQuantity_1 = require("./CreateInitialWarehousesitemsQuantity");
const WarehousesItemsQuantitySync_1 = require("./Integrations/WarehousesItemsQuantitySync");
const WarehousesDTOValidators_1 = require("./Integrations/WarehousesDTOValidators");
const DeleteItemWarehousesQuantity_1 = require("./commands/DeleteItemWarehousesQuantity");
const AccountsTransactionsWarehouses_1 = require("./AccountsTransactionsWarehouses");
const Tenancy_module_2 = require("../Tenancy/TenancyModels/Tenancy.module");
const Warehouse_model_1 = require("./models/Warehouse.model");
const ValidateWarehouseExistance_1 = require("./Integrations/ValidateWarehouseExistance");
const models = [(0, Tenancy_module_2.RegisterTenancyModel)(Warehouse_model_1.Warehouse)];
let WarehousesModule = class WarehousesModule {
};
exports.WarehousesModule = WarehousesModule;
exports.WarehousesModule = WarehousesModule = __decorate([
    (0, common_1.Module)({
        imports: [Tenancy_module_1.TenancyModule, TenancyDB_module_1.TenancyDatabaseModule, ...models],
        controllers: [Warehouses_controller_1.WarehousesController, WarehouseItems_controller_1.WarehouseItemsController],
        providers: [
            CreateWarehouse_service_1.CreateWarehouse,
            EditWarehouse_service_1.EditWarehouse,
            DeleteWarehouse_service_1.DeleteWarehouseService,
            GetWarehouse_1.GetWarehouse,
            GetWarehouses_1.GetWarehouses,
            GetItemWarehouses_1.GetItemWarehouses,
            WarehouseMarkPrimary_service_1.WarehouseMarkPrimary,
            WarehouseValidator_service_1.WarehouseValidator,
            WarehousesApplication_service_1.WarehousesApplication,
            ActivateWarehouses_service_1.ActivateWarehousesService,
            CreateInitialWarehouse_service_1.CreateInitialWarehouse,
            WarehousesSettings_1.WarehousesSettings,
            nestjs_i18n_1.I18nContext,
            WarehouseTransactionDTOTransform_1.WarehouseTransactionDTOTransform,
            BillWarehousesActivateSubscriber_1.BillsActivateWarehousesSubscriber,
            CreditNoteWarehousesActivateSubscriber_1.CreditsActivateWarehousesSubscriber,
            InvoiceWarehousesActivateSubscriber_1.InvoicesActivateWarehousesSubscriber,
            ReceiptWarehousesActivateSubscriber_1.ReceiptsActivateWarehousesSubscriber,
            VendorCreditWarehousesActivateSubscriber_1.VendorCreditsActivateWarehousesSubscriber,
            InventoryAdjustmentWarehouseValidatorSubscriber_1.InventoryAdjustmentWarehouseValidatorSubscriber,
            DeleteItemWarehousesQuantitySubscriber_1.DeleteItemWarehousesQuantitySubscriber,
            BillWarehousesSubscriber_1.BillWarehousesValidateSubscriber,
            CreditNoteWarehousesSubscriber_1.CreditNoteWarehousesValidateSubscriber,
            SaleReceiptWarehousesSubscriber_1.SaleReceiptWarehousesValidateSubscriber,
            SaleEstimateWarehousesSubscriber_1.SaleEstimateWarehousesValidateSubscriber,
            SaleInvoicesWarehousesSubscriber_1.SaleInvoicesWarehousesValidateSubscriber,
            VendorCreditWarehousesSubscriber_1.VendorCreditWarehousesValidateSubscriber,
            AccountsTransactionsWarehousesSubscribe_1.AccountsTransactionsWarehousesSubscribe,
            BillWarehousesActivate_1.BillActivateWarehouses,
            CreditNoteWarehousesActivate_1.CreditNotesActivateWarehouses,
            VendorCreditWarehousesActivate_1.VendorCreditActivateWarehouses,
            CreditNoteWarehousesActivate_1.CreditNotesActivateWarehouses,
            InvoiceWarehousesActivate_1.InvoicesActivateWarehouses,
            ReceiptWarehousesActivate_1.ReceiptActivateWarehouses,
            EstimateWarehousesActivate_1.EstimatesActivateWarehouses,
            InventoryTransactionsWarehousesActivate_1.InventoryActivateWarehouses,
            ActivateWarehousesSubscriber_1.ActivateWarehousesSubscriber,
            UpdateInventoryTransactionsWithWarehouse_1.UpdateInventoryTransactionsWithWarehouse,
            CreateInitialWarehousesitemsQuantity_1.CreateInitialWarehousesItemsQuantity,
            WarehousesItemsQuantitySync_1.WarehousesItemsQuantitySync,
            EstimateWarehousesActivateSubscriber_1.EstimatesActivateWarehousesSubscriber,
            InventoryTransactionsWarehousesActivateSubscriber_1.InventoryActivateWarehousesSubscriber,
            WarehousesDTOValidators_1.WarehousesDTOValidators,
            DeleteItemWarehousesQuantity_1.DeleteItemWarehousesQuantity,
            AccountsTransactionsWarehouses_1.InventoryTransactionsWarehouses,
            ValidateWarehouseExistance_1.ValidateWarehouseExistance,
        ],
        exports: [
            WarehousesSettings_1.WarehousesSettings,
            WarehouseTransactionDTOTransform_1.WarehouseTransactionDTOTransform,
            WarehousesApplication_service_1.WarehousesApplication,
            ...models,
        ],
    })
], WarehousesModule);
//# sourceMappingURL=Warehouses.module.js.map