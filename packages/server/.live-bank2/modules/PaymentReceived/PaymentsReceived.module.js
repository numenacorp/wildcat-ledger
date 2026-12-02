"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsReceivedModule = void 0;
const common_1 = require("@nestjs/common");
const nestjs_1 = require("@bull-board/nestjs");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const bullmq_1 = require("@nestjs/bullmq");
const Tenancy_module_1 = require("../Tenancy/TenancyModels/Tenancy.module");
const InventoryCostLotTracker_1 = require("../InventoryCost/models/InventoryCostLotTracker");
const PaymentsReceived_controller_1 = require("./PaymentsReceived.controller");
const PaymentReceived_application_1 = require("./PaymentReceived.application");
const CreatePaymentReceived_serivce_1 = require("./commands/CreatePaymentReceived.serivce");
const DeletePaymentReceived_service_1 = require("./commands/DeletePaymentReceived.service");
const EditPaymentReceived_service_1 = require("./commands/EditPaymentReceived.service");
const GetPaymentReceivedState_service_1 = require("./queries/GetPaymentReceivedState.service");
const GetPaymentReceived_service_1 = require("./queries/GetPaymentReceived.service");
const GetPaymentReceivedInvoices_service_1 = require("./queries/GetPaymentReceivedInvoices.service");
const GetPaymentReceivedPdf_service_1 = require("./queries/GetPaymentReceivedPdf.service");
const PaymentReceivedValidators_service_1 = require("./commands/PaymentReceivedValidators.service");
const PaymentReceivedDTOTransformer_1 = require("./commands/PaymentReceivedDTOTransformer");
const Tenancy_module_2 = require("../Tenancy/Tenancy.module");
const ChromiumlyTenancy_module_1 = require("../ChromiumlyTenancy/ChromiumlyTenancy.module");
const TemplateInjectable_module_1 = require("../TemplateInjectable/TemplateInjectable.module");
const PaymentReceivedBrandingTemplate_service_1 = require("./queries/PaymentReceivedBrandingTemplate.service");
const PaymentReceivedIncrement_service_1 = require("./commands/PaymentReceivedIncrement.service");
const Branches_module_1 = require("../Branches/Branches.module");
const Warehouses_module_1 = require("../Warehouses/Warehouses.module");
const PdfTemplates_module_1 = require("../PdfTemplate/PdfTemplates.module");
const AutoIncrementOrders_module_1 = require("../AutoIncrementOrders/AutoIncrementOrders.module");
const PaymentReceivedAutoIncrementSubscriber_1 = require("./subscribers/PaymentReceivedAutoIncrementSubscriber");
const PaymentReceivedSmsNotificationSubscriber_1 = require("./subscribers/PaymentReceivedSmsNotificationSubscriber");
const PaymentReceivedGLEntriesSubscriber_1 = require("./subscribers/PaymentReceivedGLEntriesSubscriber");
const PaymentReceivedGLEntries_1 = require("./commands/PaymentReceivedGLEntries");
const PaymentReceivedCostGLEntries_1 = require("./commands/PaymentReceivedCostGLEntries");
const PaymentReceivedCostGLEntriesSubscriber_1 = require("./subscribers/PaymentReceivedCostGLEntriesSubscriber");
const PaymentReceivedSyncInvoices_1 = require("./subscribers/PaymentReceivedSyncInvoices");
const PaymentReceivedInvoiceSync_service_1 = require("./commands/PaymentReceivedInvoiceSync.service");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const Accounts_module_1 = require("../Accounts/Accounts.module");
const PaymentReceivedMailNotification_1 = require("./commands/PaymentReceivedMailNotification");
const GetPaymentsReceived_service_1 = require("./queries/GetPaymentsReceived.service");
const MailNotification_module_1 = require("../MailNotification/MailNotification.module");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const Mail_module_1 = require("../Mail/Mail.module");
const SMS_module_1 = require("../SMS/SMS.module");
const Features_module_1 = require("../Features/Features.module");
const PaymentReceivedMailNotification_processor_1 = require("./processors/PaymentReceivedMailNotification.processor");
const PaymentReceivedSmsNotification_1 = require("./PaymentReceivedSmsNotification");
const constants_1 = require("./constants");
const SMS_constants_1 = require("../SMS/SMS.constants");
const PaymentsReceivedExportable_1 = require("./commands/PaymentsReceivedExportable");
const PaymentsReceivedImportable_1 = require("./commands/PaymentsReceivedImportable");
const PaymentsReceivedPages_service_1 = require("./queries/PaymentsReceivedPages.service");
const GetPaymentReceivedMailTemplate_service_1 = require("./queries/GetPaymentReceivedMailTemplate.service");
const GetPaymentReceivedMailState_service_1 = require("./queries/GetPaymentReceivedMailState.service");
const BulkDeletePaymentReceived_service_1 = require("./BulkDeletePaymentReceived.service");
const ValidateBulkDeletePaymentReceived_service_1 = require("./ValidateBulkDeletePaymentReceived.service");
const models = [(0, Tenancy_module_1.RegisterTenancyModel)(InventoryCostLotTracker_1.InventoryCostLotTracker)];
let PaymentsReceivedModule = class PaymentsReceivedModule {
};
exports.PaymentsReceivedModule = PaymentsReceivedModule;
exports.PaymentsReceivedModule = PaymentsReceivedModule = __decorate([
    (0, common_1.Module)({
        controllers: [PaymentsReceived_controller_1.PaymentReceivesController],
        providers: [
            PaymentReceived_application_1.PaymentReceivesApplication,
            PaymentReceivedSmsNotification_1.PaymentReceivedSmsNotification,
            CreatePaymentReceived_serivce_1.CreatePaymentReceivedService,
            DeletePaymentReceived_service_1.DeletePaymentReceivedService,
            EditPaymentReceived_service_1.EditPaymentReceivedService,
            GetPaymentReceivedState_service_1.GetPaymentReceivedStateService,
            GetPaymentReceived_service_1.GetPaymentReceivedService,
            GetPaymentReceivedInvoices_service_1.GetPaymentReceivedInvoices,
            GetPaymentReceivedPdf_service_1.GetPaymentReceivedPdfService,
            PaymentReceivedValidators_service_1.PaymentReceivedValidators,
            PaymentReceivedDTOTransformer_1.PaymentReceiveDTOTransformer,
            PaymentReceivedBrandingTemplate_service_1.PaymentReceivedBrandingTemplate,
            PaymentReceivedIncrement_service_1.PaymentReceivedIncrement,
            PaymentReceivedGLEntries_1.PaymentReceivedGLEntries,
            PaymentReceivedCostGLEntries_1.PaymentReceivedCostGLEntries,
            PaymentReceivedInvoiceSync_service_1.PaymentReceivedInvoiceSync,
            PaymentReceivedAutoIncrementSubscriber_1.PaymentReceivedAutoIncrementSubscriber,
            PaymentReceivedSmsNotificationSubscriber_1.PaymentReceivedSmsNotificationSubscriber,
            PaymentReceivedGLEntriesSubscriber_1.PaymentReceivedGLEntriesSubscriber,
            PaymentReceivedCostGLEntriesSubscriber_1.PaymentReceivedCostGLEntriesSubscriber,
            PaymentReceivedSyncInvoices_1.PaymentReceivedSyncInvoicesSubscriber,
            GetPaymentsReceived_service_1.GetPaymentsReceivedService,
            PaymentReceivedMailNotification_1.SendPaymentReceiveMailNotification,
            PaymentReceivedMailNotification_processor_1.SendPaymentReceivedMailProcessor,
            PaymentsReceivedExportable_1.PaymentsReceivedExportable,
            PaymentsReceivedImportable_1.PaymentsReceivedImportable,
            PaymentsReceivedPages_service_1.PaymentsReceivedPagesService,
            GetPaymentReceivedMailTemplate_service_1.GetPaymentReceivedMailTemplate,
            GetPaymentReceivedMailState_service_1.GetPaymentReceivedMailState,
            BulkDeletePaymentReceived_service_1.BulkDeletePaymentReceivedService,
            ValidateBulkDeletePaymentReceived_service_1.ValidateBulkDeletePaymentReceivedService,
        ],
        exports: [
            PaymentReceived_application_1.PaymentReceivesApplication,
            CreatePaymentReceived_serivce_1.CreatePaymentReceivedService,
            PaymentReceivedGLEntries_1.PaymentReceivedGLEntries,
            PaymentsReceivedExportable_1.PaymentsReceivedExportable,
            PaymentsReceivedImportable_1.PaymentsReceivedImportable,
            PaymentReceivedValidators_service_1.PaymentReceivedValidators,
        ],
        imports: [
            Tenancy_module_2.TenancyModule,
            ...models,
            ChromiumlyTenancy_module_1.ChromiumlyTenancyModule,
            TemplateInjectable_module_1.TemplateInjectableModule,
            Branches_module_1.BranchesModule,
            Warehouses_module_1.WarehousesModule,
            PdfTemplates_module_1.PdfTemplatesModule,
            AutoIncrementOrders_module_1.AutoIncrementOrdersModule,
            Ledger_module_1.LedgerModule,
            Accounts_module_1.AccountsModule,
            MailNotification_module_1.MailNotificationModule,
            DynamicList_module_1.DynamicListModule,
            Mail_module_1.MailModule,
            SMS_module_1.SMSModule,
            Features_module_1.FeaturesModule,
            bullmq_1.BullModule.registerQueue({ name: SMS_constants_1.SMS_QUEUE }),
            bullmq_1.BullModule.registerQueue({ name: constants_1.SEND_PAYMENT_RECEIVED_MAIL_QUEUE }),
            nestjs_1.BullBoardModule.forFeature({
                name: constants_1.SEND_PAYMENT_RECEIVED_MAIL_QUEUE,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
        ],
    })
], PaymentsReceivedModule);
//# sourceMappingURL=PaymentsReceived.module.js.map