"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleInvoicesModule = void 0;
const common_1 = require("@nestjs/common");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const TenancyDB_module_1 = require("../Tenancy/TenancyDB/TenancyDB.module");
const CreateSaleInvoice_service_1 = require("./commands/CreateSaleInvoice.service");
const DeleteSaleInvoice_service_1 = require("./commands/DeleteSaleInvoice.service");
const DeliverSaleInvoice_service_1 = require("./commands/DeliverSaleInvoice.service");
const EditSaleInvoice_service_1 = require("./commands/EditSaleInvoice.service");
const GenerateInvoicePaymentLink_service_1 = require("./commands/GenerateInvoicePaymentLink.service");
const SaleInvoiceIncrement_service_1 = require("./commands/SaleInvoiceIncrement.service");
const GetInvoicePaymentMail_service_1 = require("./queries/GetInvoicePaymentMail.service");
const GetSaleInvoice_service_1 = require("./queries/GetSaleInvoice.service");
const GetSaleInvoicesPayable_service_1 = require("./queries/GetSaleInvoicesPayable.service");
const GetSaleInvoiceState_service_1 = require("./queries/GetSaleInvoiceState.service");
const SaleInvoicePdf_service_1 = require("./queries/SaleInvoicePdf.service");
const SaleInvoices_application_1 = require("./SaleInvoices.application");
const ItemsEntries_service_1 = require("../Items/ItemsEntries.service");
const CommandSaleInvoiceValidators_service_1 = require("./commands/CommandSaleInvoiceValidators.service");
const CommandSaleInvoiceDTOTransformer_service_1 = require("./commands/CommandSaleInvoiceDTOTransformer.service");
const SaleEstimateValidators_service_1 = require("../SaleEstimates/commands/SaleEstimateValidators.service");
const UnlinkConvertedSaleEstimate_service_1 = require("../SaleEstimates/commands/UnlinkConvertedSaleEstimate.service");
const PdfTemplates_module_1 = require("../PdfTemplate/PdfTemplates.module");
const AutoIncrementOrders_module_1 = require("../AutoIncrementOrders/AutoIncrementOrders.module");
const ChromiumlyTenancy_module_1 = require("../ChromiumlyTenancy/ChromiumlyTenancy.module");
const SaleInvoicePdfTemplate_service_1 = require("./queries/SaleInvoicePdfTemplate.service");
const WriteoffSaleInvoice_service_1 = require("./commands/WriteoffSaleInvoice.service");
const GetInvoicePayments_service_1 = require("./queries/GetInvoicePayments.service");
const Branches_module_1 = require("../Branches/Branches.module");
const Warehouses_module_1 = require("../Warehouses/Warehouses.module");
const TaxRate_module_1 = require("../TaxRates/TaxRate.module");
const SaleInvoices_controller_1 = require("./SaleInvoices.controller");
const InvoiceGLEntriesSubscriber_1 = require("./subscribers/InvoiceGLEntriesSubscriber");
const InvoiceGLEntries_1 = require("./ledger/InvoiceGLEntries");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const Accounts_module_1 = require("../Accounts/Accounts.module");
const SaleInvoiceWriteoffSubscriber_1 = require("./subscribers/SaleInvoiceWriteoffSubscriber");
const SaleInvoiceWriteoffGLStorage_1 = require("./commands/writeoff/SaleInvoiceWriteoffGLStorage");
const InvoiceInventoryTransactions_1 = require("./commands/inventory/InvoiceInventoryTransactions");
const Mail_module_1 = require("../Mail/Mail.module");
const SMS_module_1 = require("../SMS/SMS.module");
const Features_module_1 = require("../Features/Features.module");
const GetSaleInvoices_1 = require("./queries/GetSaleInvoices");
const SendSaleInvoiceMail_1 = require("./commands/SendSaleInvoiceMail");
const SaleInvoiceSmsNotification_1 = require("./SaleInvoiceSmsNotification");
const GetSaleInvoiceMailState_service_1 = require("./queries/GetSaleInvoiceMailState.service");
const InventoryCost_module_1 = require("../InventoryCost/InventoryCost.module");
const SendInvoiceInvoiceMailCommon_service_1 = require("./commands/SendInvoiceInvoiceMailCommon.service");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const MailNotification_module_1 = require("../MailNotification/MailNotification.module");
const SendSaleInvoiceMail_processor_1 = require("./processors/SendSaleInvoiceMail.processor");
const nestjs_1 = require("@bull-board/nestjs");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const bullmq_1 = require("@nestjs/bullmq");
const constants_1 = require("./constants");
const SMS_constants_1 = require("../SMS/SMS.constants");
const InvoicePaymentIntegrationSubscriber_1 = require("./subscribers/InvoicePaymentIntegrationSubscriber");
const InvoiceChangeStatusOnMailSentSubscriber_1 = require("./subscribers/InvoiceChangeStatusOnMailSentSubscriber");
const InvoiceCostGLEntriesSubscriber_1 = require("./subscribers/InvoiceCostGLEntriesSubscriber");
const InvoicePaymentGLRewriteSubscriber_1 = require("./subscribers/InvoicePaymentGLRewriteSubscriber");
const InvoiceWriteInventoryTransactions_1 = require("./subscribers/InvoiceWriteInventoryTransactions");
const SaleInvoiceAutoIncrementSubscriber_1 = require("./subscribers/SaleInvoiceAutoIncrementSubscriber");
const SaleInvoiceSmsNotificationSubscriber_1 = require("./subscribers/SaleInvoiceSmsNotificationSubscriber");
const SaleInvoiceCostGLEntries_1 = require("./SaleInvoiceCostGLEntries");
const InvoicePaymentsGLRewrite_1 = require("./InvoicePaymentsGLRewrite");
const PaymentsReceived_module_1 = require("../PaymentReceived/PaymentsReceived.module");
const SalesInvoicesCost_1 = require("./SalesInvoicesCost");
const SaleInvoicesExportable_1 = require("./commands/SaleInvoicesExportable");
const SaleInvoicesImportable_1 = require("./commands/SaleInvoicesImportable");
const PaymentLinks_module_1 = require("../PaymentLinks/PaymentLinks.module");
const BulkDeleteSaleInvoices_service_1 = require("./BulkDeleteSaleInvoices.service");
const ValidateBulkDeleteSaleInvoices_service_1 = require("./ValidateBulkDeleteSaleInvoices.service");
const Subscription_module_1 = require("../Subscription/Subscription.module");
let SaleInvoicesModule = class SaleInvoicesModule {
};
exports.SaleInvoicesModule = SaleInvoicesModule;
exports.SaleInvoicesModule = SaleInvoicesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_1.TenancyModule,
            TenancyDB_module_1.TenancyDatabaseModule,
            Subscription_module_1.SubscriptionModule,
            PdfTemplates_module_1.PdfTemplatesModule,
            AutoIncrementOrders_module_1.AutoIncrementOrdersModule,
            ChromiumlyTenancy_module_1.ChromiumlyTenancyModule,
            Branches_module_1.BranchesModule,
            Warehouses_module_1.WarehousesModule,
            TaxRate_module_1.TaxRatesModule,
            PaymentsReceived_module_1.PaymentsReceivedModule,
            Ledger_module_1.LedgerModule,
            Accounts_module_1.AccountsModule,
            Mail_module_1.MailModule,
            SMS_module_1.SMSModule,
            Features_module_1.FeaturesModule,
            MailNotification_module_1.MailNotificationModule,
            bullmq_1.BullModule.registerQueue({ name: SMS_constants_1.SMS_QUEUE }),
            (0, common_1.forwardRef)(() => InventoryCost_module_1.InventoryCostModule),
            (0, common_1.forwardRef)(() => PaymentLinks_module_1.PaymentLinksModule),
            DynamicList_module_1.DynamicListModule,
            bullmq_1.BullModule.registerQueue({ name: constants_1.SendSaleInvoiceQueue }),
            nestjs_1.BullBoardModule.forFeature({
                name: constants_1.SendSaleInvoiceQueue,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
        ],
        controllers: [SaleInvoices_controller_1.SaleInvoicesController],
        providers: [
            CreateSaleInvoice_service_1.CreateSaleInvoice,
            EditSaleInvoice_service_1.EditSaleInvoice,
            DeleteSaleInvoice_service_1.DeleteSaleInvoice,
            GetSaleInvoicesPayable_service_1.GetSaleInvoicesPayable,
            DeliverSaleInvoice_service_1.DeliverSaleInvoice,
            GenerateInvoicePaymentLink_service_1.GenerateShareLink,
            GetInvoicePaymentMail_service_1.GetInvoicePaymentMail,
            SaleInvoiceIncrement_service_1.SaleInvoiceIncrement,
            GetSaleInvoiceState_service_1.GetSaleInvoiceState,
            GetSaleInvoice_service_1.GetSaleInvoice,
            GetInvoicePaymentMail_service_1.GetInvoicePaymentMail,
            SaleInvoicePdf_service_1.SaleInvoicePdf,
            SaleInvoices_application_1.SaleInvoiceApplication,
            ItemsEntries_service_1.ItemsEntriesService,
            CommandSaleInvoiceValidators_service_1.CommandSaleInvoiceValidators,
            CommandSaleInvoiceDTOTransformer_service_1.CommandSaleInvoiceDTOTransformer,
            SaleEstimateValidators_service_1.SaleEstimateValidators,
            UnlinkConvertedSaleEstimate_service_1.UnlinkConvertedSaleEstimate,
            SaleInvoicePdfTemplate_service_1.SaleInvoicePdfTemplate,
            WriteoffSaleInvoice_service_1.WriteoffSaleInvoice,
            GetInvoicePayments_service_1.GetInvoicePaymentsService,
            InvoiceGLEntries_1.SaleInvoiceGLEntries,
            InvoiceGLEntriesSubscriber_1.InvoiceGLEntriesSubscriber,
            SaleInvoiceWriteoffGLStorage_1.SaleInvoiceWriteoffGLStorage,
            SaleInvoiceWriteoffSubscriber_1.SaleInvoiceWriteoffSubscriber,
            InvoiceInventoryTransactions_1.InvoiceInventoryTransactions,
            SendSaleInvoiceMail_1.SendSaleInvoiceMail,
            GetSaleInvoices_1.GetSaleInvoicesService,
            GetSaleInvoiceMailState_service_1.GetSaleInvoiceMailState,
            SaleInvoiceSmsNotification_1.SaleInvoiceSmsNotification,
            SendInvoiceInvoiceMailCommon_service_1.SendSaleInvoiceMailCommon,
            SendSaleInvoiceMail_processor_1.SendSaleInvoiceMailProcessor,
            SaleInvoiceCostGLEntries_1.SaleInvoiceCostGLEntries,
            InvoicePaymentIntegrationSubscriber_1.InvoicePaymentIntegrationSubscriber,
            InvoiceChangeStatusOnMailSentSubscriber_1.InvoiceChangeStatusOnMailSentSubscriber,
            InvoiceCostGLEntriesSubscriber_1.InvoiceCostGLEntriesSubscriber,
            InvoicePaymentGLRewriteSubscriber_1.InvoicePaymentGLRewriteSubscriber,
            InvoiceWriteInventoryTransactions_1.SaleInvoiceWriteInventoryTransactionsSubscriber,
            SaleInvoiceAutoIncrementSubscriber_1.SaleInvoiceAutoIncrementSubscriber,
            SaleInvoiceSmsNotificationSubscriber_1.SaleInvoiceSmsNotificationSubscriber,
            InvoicePaymentsGLRewrite_1.InvoicePaymentsGLEntriesRewrite,
            SalesInvoicesCost_1.SaleInvoicesCost,
            SaleInvoicesExportable_1.SaleInvoicesExportable,
            SaleInvoicesImportable_1.SaleInvoicesImportable,
            BulkDeleteSaleInvoices_service_1.BulkDeleteSaleInvoicesService,
            ValidateBulkDeleteSaleInvoices_service_1.ValidateBulkDeleteSaleInvoicesService,
        ],
        exports: [
            GetSaleInvoice_service_1.GetSaleInvoice,
            CreateSaleInvoice_service_1.CreateSaleInvoice,
            SendSaleInvoiceMail_1.SendSaleInvoiceMail,
            SalesInvoicesCost_1.SaleInvoicesCost,
            SaleInvoicePdf_service_1.SaleInvoicePdf,
            SaleInvoicesExportable_1.SaleInvoicesExportable,
            SaleInvoicesImportable_1.SaleInvoicesImportable,
        ],
    })
], SaleInvoicesModule);
//# sourceMappingURL=SaleInvoices.module.js.map