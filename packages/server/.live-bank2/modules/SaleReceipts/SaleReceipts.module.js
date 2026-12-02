"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleReceiptsModule = void 0;
const common_1 = require("@nestjs/common");
const nestjs_1 = require("@bull-board/nestjs");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const bullmq_1 = require("@nestjs/bullmq");
const SaleReceiptApplication_service_1 = require("./SaleReceiptApplication.service");
const CreateSaleReceipt_service_1 = require("./commands/CreateSaleReceipt.service");
const EditSaleReceipt_service_1 = require("./commands/EditSaleReceipt.service");
const GetSaleReceipt_service_1 = require("./queries/GetSaleReceipt.service");
const DeleteSaleReceipt_service_1 = require("./commands/DeleteSaleReceipt.service");
const CloseSaleReceipt_service_1 = require("./commands/CloseSaleReceipt.service");
const SaleReceiptsPdf_service_1 = require("./queries/SaleReceiptsPdf.service");
const GetSaleReceiptState_service_1 = require("./queries/GetSaleReceiptState.service");
const Items_module_1 = require("../Items/Items.module");
const SaleReceiptDTOTransformer_service_1 = require("./commands/SaleReceiptDTOTransformer.service");
const SaleReceiptValidators_service_1 = require("./commands/SaleReceiptValidators.service");
const ChromiumlyTenancy_module_1 = require("../ChromiumlyTenancy/ChromiumlyTenancy.module");
const TemplateInjectable_module_1 = require("../TemplateInjectable/TemplateInjectable.module");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const SaleReceiptBrandingTemplate_service_1 = require("./queries/SaleReceiptBrandingTemplate.service");
const Branches_module_1 = require("../Branches/Branches.module");
const Warehouses_module_1 = require("../Warehouses/Warehouses.module");
const SaleReceiptIncrement_service_1 = require("./commands/SaleReceiptIncrement.service");
const PdfTemplates_module_1 = require("../PdfTemplate/PdfTemplates.module");
const AutoIncrementOrders_module_1 = require("../AutoIncrementOrders/AutoIncrementOrders.module");
const SaleReceipts_controller_1 = require("./SaleReceipts.controller");
const SaleReceiptGLEntriesSubscriber_1 = require("./subscribers/SaleReceiptGLEntriesSubscriber");
const SaleReceiptGLEntries_1 = require("./ledger/SaleReceiptGLEntries");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const Accounts_module_1 = require("../Accounts/Accounts.module");
const SaleReceiptWriteInventoryTransactions_1 = require("./inventory/SaleReceiptWriteInventoryTransactions");
const GetSaleReceipts_service_1 = require("./queries/GetSaleReceipts.service");
const SaleReceiptMailNotification_1 = require("./commands/SaleReceiptMailNotification");
const SaleReceiptInventoryTransactions_1 = require("./inventory/SaleReceiptInventoryTransactions");
const InventoryCost_module_1 = require("../InventoryCost/InventoryCost.module");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const MailNotification_module_1 = require("../MailNotification/MailNotification.module");
const SendSaleReceiptMail_process_1 = require("./processes/SendSaleReceiptMail.process");
const Mail_module_1 = require("../Mail/Mail.module");
const SMS_module_1 = require("../SMS/SMS.module");
const Features_module_1 = require("../Features/Features.module");
const SaleReceiptSmsNotification_1 = require("./SaleReceiptSmsNotification");
const constants_1 = require("./constants");
const SMS_constants_1 = require("../SMS/SMS.constants");
const SaleReceiptsExportable_1 = require("./commands/SaleReceiptsExportable");
const SaleReceiptsImportable_1 = require("./commands/SaleReceiptsImportable");
const GetSaleReceiptMailState_service_1 = require("./queries/GetSaleReceiptMailState.service");
const GetSaleReceiptMailTemplate_service_1 = require("./queries/GetSaleReceiptMailTemplate.service");
const SaleReceiptAutoIncrementSubscriber_1 = require("./subscribers/SaleReceiptAutoIncrementSubscriber");
const SaleReceiptSmsNotificationSubscriber_1 = require("./subscribers/SaleReceiptSmsNotificationSubscriber");
const SaleReceiptCostGLEntriesSubscriber_1 = require("./subscribers/SaleReceiptCostGLEntriesSubscriber");
const SaleReceiptCostGLEntries_1 = require("./SaleReceiptCostGLEntries");
const BulkDeleteSaleReceipts_service_1 = require("./BulkDeleteSaleReceipts.service");
const ValidateBulkDeleteSaleReceipts_service_1 = require("./ValidateBulkDeleteSaleReceipts.service");
let SaleReceiptsModule = class SaleReceiptsModule {
};
exports.SaleReceiptsModule = SaleReceiptsModule;
exports.SaleReceiptsModule = SaleReceiptsModule = __decorate([
    (0, common_1.Module)({
        controllers: [SaleReceipts_controller_1.SaleReceiptsController],
        imports: [
            Tenancy_module_1.TenancyModule,
            Items_module_1.ItemsModule,
            ChromiumlyTenancy_module_1.ChromiumlyTenancyModule,
            TemplateInjectable_module_1.TemplateInjectableModule,
            Branches_module_1.BranchesModule,
            Warehouses_module_1.WarehousesModule,
            PdfTemplates_module_1.PdfTemplatesModule,
            AutoIncrementOrders_module_1.AutoIncrementOrdersModule,
            Ledger_module_1.LedgerModule,
            Accounts_module_1.AccountsModule,
            InventoryCost_module_1.InventoryCostModule,
            DynamicList_module_1.DynamicListModule,
            Mail_module_1.MailModule,
            SMS_module_1.SMSModule,
            Features_module_1.FeaturesModule,
            MailNotification_module_1.MailNotificationModule,
            bullmq_1.BullModule.registerQueue({ name: SMS_constants_1.SMS_QUEUE }),
            bullmq_1.BullModule.registerQueue({ name: constants_1.SendSaleReceiptMailQueue }),
            nestjs_1.BullBoardModule.forFeature({
                name: constants_1.SendSaleReceiptMailQueue,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
        ],
        providers: [
            SaleReceiptValidators_service_1.SaleReceiptValidators,
            SaleReceiptApplication_service_1.SaleReceiptApplication,
            SaleReceiptSmsNotification_1.SaleReceiptSmsNotification,
            CreateSaleReceipt_service_1.CreateSaleReceipt,
            EditSaleReceipt_service_1.EditSaleReceipt,
            GetSaleReceipt_service_1.GetSaleReceipt,
            DeleteSaleReceipt_service_1.DeleteSaleReceipt,
            CloseSaleReceipt_service_1.CloseSaleReceipt,
            SaleReceiptsPdf_service_1.SaleReceiptsPdfService,
            GetSaleReceiptState_service_1.GetSaleReceiptState,
            SaleReceiptDTOTransformer_service_1.SaleReceiptDTOTransformer,
            SaleReceiptBrandingTemplate_service_1.SaleReceiptBrandingTemplate,
            SaleReceiptIncrement_service_1.SaleReceiptIncrement,
            SaleReceiptGLEntries_1.SaleReceiptGLEntries,
            SaleReceiptGLEntriesSubscriber_1.SaleReceiptGLEntriesSubscriber,
            GetSaleReceipts_service_1.GetSaleReceiptsService,
            SaleReceiptMailNotification_1.SaleReceiptMailNotification,
            SaleReceiptInventoryTransactions_1.SaleReceiptInventoryTransactions,
            SaleReceiptWriteInventoryTransactions_1.SaleReceiptInventoryTransactionsSubscriber,
            SendSaleReceiptMail_process_1.SendSaleReceiptMailProcess,
            SaleReceiptsExportable_1.SaleReceiptsExportable,
            SaleReceiptsImportable_1.SaleReceiptsImportable,
            GetSaleReceiptMailState_service_1.GetSaleReceiptMailStateService,
            GetSaleReceiptMailTemplate_service_1.GetSaleReceiptMailTemplateService,
            SaleReceiptAutoIncrementSubscriber_1.SaleReceiptAutoIncrementSubscriber,
            SaleReceiptSmsNotificationSubscriber_1.SaleReceiptSmsNotificationSubscriber,
            SaleReceiptCostGLEntries_1.SaleReceiptCostGLEntries,
            SaleReceiptCostGLEntriesSubscriber_1.SaleReceiptCostGLEntriesSubscriber,
            BulkDeleteSaleReceipts_service_1.BulkDeleteSaleReceiptsService,
            ValidateBulkDeleteSaleReceipts_service_1.ValidateBulkDeleteSaleReceiptsService,
        ],
    })
], SaleReceiptsModule);
//# sourceMappingURL=SaleReceipts.module.js.map