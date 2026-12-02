"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VendorCreditsModule = void 0;
const common_1 = require("@nestjs/common");
const CreateVendorCredit_service_1 = require("./commands/CreateVendorCredit.service");
const DeleteVendorCredit_service_1 = require("./commands/DeleteVendorCredit.service");
const EditVendorCredit_service_1 = require("./commands/EditVendorCredit.service");
const VendorCreditDTOTransform_service_1 = require("./commands/VendorCreditDTOTransform.service");
const VendorCreditAutoIncrement_service_1 = require("./commands/VendorCreditAutoIncrement.service");
const GetRefundVendorCredit_service_1 = require("../VendorCreditsRefund/queries/GetRefundVendorCredit.service");
const GetVendorCredit_service_1 = require("./queries/GetVendorCredit.service");
const VendorCredits_controller_1 = require("./VendorCredits.controller");
const Items_module_1 = require("../Items/Items.module");
const TemplateInjectable_module_1 = require("../TemplateInjectable/TemplateInjectable.module");
const AutoIncrementOrders_module_1 = require("../AutoIncrementOrders/AutoIncrementOrders.module");
const ChromiumlyTenancy_module_1 = require("../ChromiumlyTenancy/ChromiumlyTenancy.module");
const PdfTemplates_module_1 = require("../PdfTemplate/PdfTemplates.module");
const Branches_module_1 = require("../Branches/Branches.module");
const Warehouses_module_1 = require("../Warehouses/Warehouses.module");
const VendorCreditsApplication_service_1 = require("./VendorCreditsApplication.service");
const OpenVendorCredit_service_1 = require("./commands/OpenVendorCredit.service");
const VendorCreditGLEntriesSubscriber_1 = require("./subscribers/VendorCreditGLEntriesSubscriber");
const VendorCreditGLEntries_1 = require("./commands/VendorCreditGLEntries");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const Accounts_module_1 = require("../Accounts/Accounts.module");
const VendorCreditInventoryTransactionsSusbcriber_1 = require("./subscribers/VendorCreditInventoryTransactionsSusbcriber");
const VendorCreditAutoSerialSubscriber_1 = require("./subscribers/VendorCreditAutoSerialSubscriber");
const VendorCreditInventoryTransactions_1 = require("./commands/VendorCreditInventoryTransactions");
const GetVendorCredits_service_1 = require("./queries/GetVendorCredits.service");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const InventoryCost_module_1 = require("../InventoryCost/InventoryCost.module");
const VendorCreditsExportable_1 = require("./commands/VendorCreditsExportable");
const VendorCreditsImportable_1 = require("./commands/VendorCreditsImportable");
const BulkDeleteVendorCredits_service_1 = require("./BulkDeleteVendorCredits.service");
const ValidateBulkDeleteVendorCredits_service_1 = require("./ValidateBulkDeleteVendorCredits.service");
let VendorCreditsModule = class VendorCreditsModule {
};
exports.VendorCreditsModule = VendorCreditsModule;
exports.VendorCreditsModule = VendorCreditsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Items_module_1.ItemsModule,
            PdfTemplates_module_1.PdfTemplatesModule,
            ChromiumlyTenancy_module_1.ChromiumlyTenancyModule,
            TemplateInjectable_module_1.TemplateInjectableModule,
            AutoIncrementOrders_module_1.AutoIncrementOrdersModule,
            Branches_module_1.BranchesModule,
            Warehouses_module_1.WarehousesModule,
            Ledger_module_1.LedgerModule,
            Accounts_module_1.AccountsModule,
            DynamicList_module_1.DynamicListModule,
            InventoryCost_module_1.InventoryCostModule,
        ],
        providers: [
            CreateVendorCredit_service_1.CreateVendorCreditService,
            DeleteVendorCredit_service_1.DeleteVendorCreditService,
            EditVendorCredit_service_1.EditVendorCreditService,
            VendorCreditDTOTransform_service_1.VendorCreditDTOTransformService,
            VendorCreditAutoIncrement_service_1.VendorCreditAutoIncrementService,
            GetRefundVendorCredit_service_1.GetRefundVendorCreditService,
            GetVendorCredit_service_1.GetVendorCreditService,
            GetVendorCredits_service_1.GetVendorCreditsService,
            VendorCreditsApplication_service_1.VendorCreditsApplicationService,
            OpenVendorCredit_service_1.OpenVendorCreditService,
            VendorCreditGLEntries_1.VendorCreditGLEntries,
            VendorCreditGLEntriesSubscriber_1.VendorCreditGlEntriesSubscriber,
            VendorCreditInventoryTransactions_1.VendorCreditInventoryTransactions,
            VendorCreditInventoryTransactionsSusbcriber_1.VendorCreditInventoryTransactionsSubscriber,
            VendorCreditAutoSerialSubscriber_1.VendorCreditAutoSerialSubscriber,
            VendorCreditsExportable_1.VendorCreditsExportable,
            VendorCreditsImportable_1.VendorCreditsImportable,
            BulkDeleteVendorCredits_service_1.BulkDeleteVendorCreditsService,
            ValidateBulkDeleteVendorCredits_service_1.ValidateBulkDeleteVendorCreditsService,
        ],
        exports: [
            CreateVendorCredit_service_1.CreateVendorCreditService,
            DeleteVendorCredit_service_1.DeleteVendorCreditService,
            EditVendorCredit_service_1.EditVendorCreditService,
            VendorCreditDTOTransform_service_1.VendorCreditDTOTransformService,
            VendorCreditAutoIncrement_service_1.VendorCreditAutoIncrementService,
            GetRefundVendorCredit_service_1.GetRefundVendorCreditService,
            GetVendorCredit_service_1.GetVendorCreditService,
            VendorCreditsApplication_service_1.VendorCreditsApplicationService,
            OpenVendorCredit_service_1.OpenVendorCreditService,
            VendorCreditsExportable_1.VendorCreditsExportable,
            VendorCreditsImportable_1.VendorCreditsImportable,
            BulkDeleteVendorCredits_service_1.BulkDeleteVendorCreditsService,
            ValidateBulkDeleteVendorCredits_service_1.ValidateBulkDeleteVendorCreditsService,
        ],
        controllers: [VendorCredits_controller_1.VendorCreditsController],
    })
], VendorCreditsModule);
//# sourceMappingURL=VendorCredits.module.js.map