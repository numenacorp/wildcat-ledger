"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecurringInvoicesModule = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const nestjs_1 = require("@bull-board/nestjs");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const TenancyDB_module_1 = require("../Tenancy/TenancyDB/TenancyDB.module");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const ItemsEntries_service_1 = require("../Items/ItemsEntries.service");
const WarehousesSettings_1 = require("../Warehouses/WarehousesSettings");
const BranchesSettings_1 = require("../Branches/BranchesSettings");
const SaleInvoices_module_1 = require("../SaleInvoices/SaleInvoices.module");
const PdfTemplates_module_1 = require("../PdfTemplate/PdfTemplates.module");
const AutoIncrementOrders_module_1 = require("../AutoIncrementOrders/AutoIncrementOrders.module");
const RecurringInvoices_controller_1 = require("./RecurringInvoices.controller");
const RecurringInvoices_application_1 = require("./RecurringInvoices.application");
const CreateRecurringInvoice_service_1 = require("./commands/CreateRecurringInvoice.service");
const EditRecurringInvoice_service_1 = require("./commands/EditRecurringInvoice.service");
const DeleteRecurringInvoice_service_1 = require("./commands/DeleteRecurringInvoice.service");
const PauseRecurringInvoice_service_1 = require("./commands/PauseRecurringInvoice.service");
const ResumeRecurringInvoice_service_1 = require("./commands/ResumeRecurringInvoice.service");
const GenerateRecurringInvoice_service_1 = require("./commands/GenerateRecurringInvoice.service");
const GenerateDueRecurringInvoices_service_1 = require("./commands/GenerateDueRecurringInvoices.service");
const RecurringInvoiceDTOTransformer_service_1 = require("./commands/RecurringInvoiceDTOTransformer.service");
const RecurringInvoiceValidators_service_1 = require("./commands/RecurringInvoiceValidators.service");
const GetRecurringInvoices_service_1 = require("./queries/GetRecurringInvoices.service");
const GetRecurringInvoice_service_1 = require("./queries/GetRecurringInvoice.service");
const GetRecurringInvoiceInvoices_service_1 = require("./queries/GetRecurringInvoiceInvoices.service");
const GetRecurringInvoiceState_service_1 = require("./queries/GetRecurringInvoiceState.service");
const RecurringInvoicesQueue_service_1 = require("./services/RecurringInvoicesQueue.service");
const RecurringInvoicesBootstrap_service_1 = require("./services/RecurringInvoicesBootstrap.service");
const ScanRecurringInvoices_service_1 = require("./services/ScanRecurringInvoices.service");
const RecurringInvoices_processor_1 = require("./processors/RecurringInvoices.processor");
const RecurringInvoice_types_1 = require("./RecurringInvoice.types");
const SystemModels_module_1 = require("../System/SystemModels/SystemModels.module");
const UserTenant_model_1 = require("../System/models/UserTenant.model");
let RecurringInvoicesModule = class RecurringInvoicesModule {
};
exports.RecurringInvoicesModule = RecurringInvoicesModule;
exports.RecurringInvoicesModule = RecurringInvoicesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_1.TenancyModule,
            TenancyDB_module_1.TenancyDatabaseModule,
            DynamicList_module_1.DynamicListModule,
            SaleInvoices_module_1.SaleInvoicesModule,
            PdfTemplates_module_1.PdfTemplatesModule,
            AutoIncrementOrders_module_1.AutoIncrementOrdersModule,
            bullmq_1.BullModule.registerQueue({ name: RecurringInvoice_types_1.RECURRING_INVOICES_QUEUE }),
            nestjs_1.BullBoardModule.forFeature({
                name: RecurringInvoice_types_1.RECURRING_INVOICES_QUEUE,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
        ],
        controllers: [RecurringInvoices_controller_1.RecurringInvoicesController],
        providers: [
            (0, SystemModels_module_1.InjectSystemModel)(UserTenant_model_1.UserTenant),
            ItemsEntries_service_1.ItemsEntriesService,
            WarehousesSettings_1.WarehousesSettings,
            BranchesSettings_1.BranchesSettingsService,
            RecurringInvoiceValidators_service_1.RecurringInvoiceValidators,
            RecurringInvoiceDTOTransformer_service_1.RecurringInvoiceDTOTransformer,
            CreateRecurringInvoice_service_1.CreateRecurringInvoice,
            EditRecurringInvoice_service_1.EditRecurringInvoice,
            DeleteRecurringInvoice_service_1.DeleteRecurringInvoice,
            PauseRecurringInvoice_service_1.PauseRecurringInvoice,
            ResumeRecurringInvoice_service_1.ResumeRecurringInvoice,
            GenerateRecurringInvoice_service_1.GenerateRecurringInvoice,
            GenerateDueRecurringInvoices_service_1.GenerateDueRecurringInvoices,
            GetRecurringInvoices_service_1.GetRecurringInvoices,
            GetRecurringInvoice_service_1.GetRecurringInvoice,
            GetRecurringInvoiceInvoices_service_1.GetRecurringInvoiceInvoices,
            GetRecurringInvoiceState_service_1.GetRecurringInvoiceState,
            RecurringInvoicesQueue_service_1.RecurringInvoicesQueue,
            RecurringInvoicesBootstrap_service_1.RecurringInvoicesBootstrap,
            ScanRecurringInvoices_service_1.ScanRecurringInvoices,
            RecurringInvoices_processor_1.RecurringInvoicesProcessor,
            RecurringInvoices_application_1.RecurringInvoicesApplication,
        ],
    })
], RecurringInvoicesModule);
//# sourceMappingURL=RecurringInvoices.module.js.map