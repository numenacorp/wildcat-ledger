"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditNotesModule = void 0;
const common_1 = require("@nestjs/common");
const nestjs_1 = require("@bull-board/nestjs");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const bullmq_1 = require("@nestjs/bullmq");
const CreateCreditNote_service_1 = require("./commands/CreateCreditNote.service");
const CommandCreditNoteDTOTransform_service_1 = require("./commands/CommandCreditNoteDTOTransform.service");
const EditCreditNote_service_1 = require("./commands/EditCreditNote.service");
const OpenCreditNote_service_1 = require("./commands/OpenCreditNote.service");
const DeleteCreditNote_service_1 = require("./commands/DeleteCreditNote.service");
const CreditNoteAutoIncrement_service_1 = require("./commands/CreditNoteAutoIncrement.service");
const CreditNoteApplication_service_1 = require("./CreditNoteApplication.service");
const CreditNotes_controller_1 = require("./CreditNotes.controller");
const GetCreditNoteState_service_1 = require("./queries/GetCreditNoteState.service");
const GetCreditNotePdf_serivce_1 = require("./queries/GetCreditNotePdf.serivce");
const Items_module_1 = require("../Items/Items.module");
const Branches_module_1 = require("../Branches/Branches.module");
const Warehouses_module_1 = require("../Warehouses/Warehouses.module");
const PdfTemplates_module_1 = require("../PdfTemplate/PdfTemplates.module");
const ChromiumlyTenancy_module_1 = require("../ChromiumlyTenancy/ChromiumlyTenancy.module");
const TemplateInjectable_module_1 = require("../TemplateInjectable/TemplateInjectable.module");
const GetCreditNote_service_1 = require("./queries/GetCreditNote.service");
const CreditNoteBrandingTemplate_service_1 = require("./queries/CreditNoteBrandingTemplate.service");
const AutoIncrementOrders_module_1 = require("../AutoIncrementOrders/AutoIncrementOrders.module");
const CreditNoteGLEntries_1 = require("./commands/CreditNoteGLEntries");
const CreditNoteGLEntriesSubscriber_1 = require("./subscribers/CreditNoteGLEntriesSubscriber");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const Accounts_module_1 = require("../Accounts/Accounts.module");
const GetCreditNotes_service_1 = require("./queries/GetCreditNotes.service");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const CreditNotesExportable_1 = require("./commands/CreditNotesExportable");
const CreditNotesImportable_1 = require("./commands/CreditNotesImportable");
const CreditNoteInventoryTransactionsSubscriber_1 = require("./subscribers/CreditNoteInventoryTransactionsSubscriber");
const RefundSyncCreditNoteBalanceSubscriber_1 = require("./subscribers/RefundSyncCreditNoteBalanceSubscriber");
const DeleteCustomerLinkedCreditSubscriber_1 = require("./subscribers/DeleteCustomerLinkedCreditSubscriber");
const CreditNoteAutoSerialSubscriber_1 = require("./subscribers/CreditNoteAutoSerialSubscriber");
const CreditNotesInventoryTransactions_1 = require("./commands/CreditNotesInventoryTransactions");
const InventoryCost_module_1 = require("../InventoryCost/InventoryCost.module");
const CreditNoteRefunds_module_1 = require("../CreditNoteRefunds/CreditNoteRefunds.module");
const CreditNotesApplyInvoice_module_1 = require("../CreditNotesApplyInvoice/CreditNotesApplyInvoice.module");
const BulkDeleteCreditNotes_service_1 = require("./BulkDeleteCreditNotes.service");
const ValidateBulkDeleteCreditNotes_service_1 = require("./ValidateBulkDeleteCreditNotes.service");
const SendCreditNoteMail_1 = require("./commands/SendCreditNoteMail");
const GetCreditNoteMailState_service_1 = require("./queries/GetCreditNoteMailState.service");
const GetCreditNoteMailTemplate_service_1 = require("./queries/GetCreditNoteMailTemplate.service");
const SendCreditNoteMail_processor_1 = require("./processors/SendCreditNoteMail.processor");
const MailNotification_module_1 = require("../MailNotification/MailNotification.module");
const Mail_module_1 = require("../Mail/Mail.module");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const CreditNotes_types_1 = require("./types/CreditNotes.types");
let CreditNotesModule = class CreditNotesModule {
};
exports.CreditNotesModule = CreditNotesModule;
exports.CreditNotesModule = CreditNotesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_1.TenancyModule,
            Items_module_1.ItemsModule,
            Branches_module_1.BranchesModule,
            Warehouses_module_1.WarehousesModule,
            PdfTemplates_module_1.PdfTemplatesModule,
            ChromiumlyTenancy_module_1.ChromiumlyTenancyModule,
            TemplateInjectable_module_1.TemplateInjectableModule,
            AutoIncrementOrders_module_1.AutoIncrementOrdersModule,
            Ledger_module_1.LedgerModule,
            Accounts_module_1.AccountsModule,
            DynamicList_module_1.DynamicListModule,
            InventoryCost_module_1.InventoryCostModule,
            MailNotification_module_1.MailNotificationModule,
            Mail_module_1.MailModule,
            (0, common_1.forwardRef)(() => CreditNoteRefunds_module_1.CreditNoteRefundsModule),
            (0, common_1.forwardRef)(() => CreditNotesApplyInvoice_module_1.CreditNotesApplyInvoiceModule),
            bullmq_1.BullModule.registerQueue({ name: CreditNotes_types_1.SendCreditNoteMailQueue }),
            nestjs_1.BullBoardModule.forFeature({
                name: CreditNotes_types_1.SendCreditNoteMailQueue,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
        ],
        providers: [
            CreateCreditNote_service_1.CreateCreditNoteService,
            GetCreditNote_service_1.GetCreditNoteService,
            CommandCreditNoteDTOTransform_service_1.CommandCreditNoteDTOTransform,
            EditCreditNote_service_1.EditCreditNoteService,
            OpenCreditNote_service_1.OpenCreditNoteService,
            DeleteCreditNote_service_1.DeleteCreditNoteService,
            GetCreditNotePdf_serivce_1.GetCreditNotePdf,
            GetCreditNotes_service_1.GetCreditNotesService,
            CreditNoteAutoIncrement_service_1.CreditNoteAutoIncrementService,
            GetCreditNoteState_service_1.GetCreditNoteState,
            CreditNoteApplication_service_1.CreditNoteApplication,
            CreditNoteBrandingTemplate_service_1.CreditNoteBrandingTemplate,
            CreditNoteGLEntries_1.CreditNoteGLEntries,
            CreditNoteGLEntriesSubscriber_1.CreditNoteGLEntriesSubscriber,
            CreditNotesExportable_1.CreditNotesExportable,
            CreditNotesImportable_1.CreditNotesImportable,
            CreditNotesInventoryTransactions_1.CreditNoteInventoryTransactions,
            CreditNoteInventoryTransactionsSubscriber_1.CreditNoteInventoryTransactionsSubscriber,
            RefundSyncCreditNoteBalanceSubscriber_1.RefundSyncCreditNoteBalanceSubscriber,
            DeleteCustomerLinkedCreditSubscriber_1.DeleteCustomerLinkedCreditSubscriber,
            CreditNoteAutoSerialSubscriber_1.CreditNoteAutoSerialSubscriber,
            BulkDeleteCreditNotes_service_1.BulkDeleteCreditNotesService,
            ValidateBulkDeleteCreditNotes_service_1.ValidateBulkDeleteCreditNotesService,
            SendCreditNoteMail_1.SendCreditNoteMail,
            GetCreditNoteMailState_service_1.GetCreditNoteMailStateService,
            GetCreditNoteMailTemplate_service_1.GetCreditNoteMailTemplateService,
            SendCreditNoteMail_processor_1.SendCreditNoteMailProcessor,
        ],
        exports: [
            CreateCreditNote_service_1.CreateCreditNoteService,
            GetCreditNote_service_1.GetCreditNoteService,
            CommandCreditNoteDTOTransform_service_1.CommandCreditNoteDTOTransform,
            EditCreditNote_service_1.EditCreditNoteService,
            OpenCreditNote_service_1.OpenCreditNoteService,
            DeleteCreditNote_service_1.DeleteCreditNoteService,
            GetCreditNotePdf_serivce_1.GetCreditNotePdf,
            CreditNoteAutoIncrement_service_1.CreditNoteAutoIncrementService,
            GetCreditNoteState_service_1.GetCreditNoteState,
            CreditNoteApplication_service_1.CreditNoteApplication,
            CreditNoteBrandingTemplate_service_1.CreditNoteBrandingTemplate,
            CreditNotesExportable_1.CreditNotesExportable,
            CreditNotesImportable_1.CreditNotesImportable,
            GetCreditNoteMailState_service_1.GetCreditNoteMailStateService,
            GetCreditNoteMailTemplate_service_1.GetCreditNoteMailTemplateService,
        ],
        controllers: [CreditNotes_controller_1.CreditNotesController],
    })
], CreditNotesModule);
//# sourceMappingURL=CreditNotes.module.js.map