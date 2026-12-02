"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaleEstimatesModule = void 0;
const common_1 = require("@nestjs/common");
const nestjs_1 = require("@bull-board/nestjs");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const bullmq_1 = require("@nestjs/bullmq");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const TenancyDB_module_1 = require("../Tenancy/TenancyDB/TenancyDB.module");
const ApproveSaleEstimate_service_1 = require("./commands/ApproveSaleEstimate.service");
const ConvetSaleEstimate_service_1 = require("./commands/ConvetSaleEstimate.service");
const CreateSaleEstimate_service_1 = require("./commands/CreateSaleEstimate.service");
const DeliverSaleEstimate_service_1 = require("./commands/DeliverSaleEstimate.service");
const EditSaleEstimate_service_1 = require("./commands/EditSaleEstimate.service");
const RejectSaleEstimate_service_1 = require("./commands/RejectSaleEstimate.service");
const SaleEstimateValidators_service_1 = require("./commands/SaleEstimateValidators.service");
const SaleEstimates_controller_1 = require("./SaleEstimates.controller");
const ItemsEntries_service_1 = require("../Items/ItemsEntries.service");
const SaleEstimateDTOTransformer_service_1 = require("./commands/SaleEstimateDTOTransformer.service");
const BranchTransactionDTOTransform_1 = require("../Branches/integrations/BranchTransactionDTOTransform");
const BranchesSettings_1 = require("../Branches/BranchesSettings");
const WarehouseTransactionDTOTransform_1 = require("../Warehouses/Integrations/WarehouseTransactionDTOTransform");
const WarehousesSettings_1 = require("../Warehouses/WarehousesSettings");
const SaleEstimateIncrement_service_1 = require("./commands/SaleEstimateIncrement.service");
const AutoIncrementOrders_service_1 = require("../AutoIncrementOrders/AutoIncrementOrders.service");
const BrandingTemplateDTOTransformer_1 = require("../PdfTemplate/BrandingTemplateDTOTransformer");
const SaleEstimates_application_1 = require("./SaleEstimates.application");
const DeleteSaleEstimate_service_1 = require("./commands/DeleteSaleEstimate.service");
const GetSaleEstimate_service_1 = require("./queries/GetSaleEstimate.service");
const GetSaleEstimateState_service_1 = require("./queries/GetSaleEstimateState.service");
const SendSaleEstimateMail_1 = require("./commands/SendSaleEstimateMail");
const GetSaleEstimates_service_1 = require("./queries/GetSaleEstimates.service");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const GetSaleEstimatePdf_1 = require("./queries/GetSaleEstimatePdf");
const MailNotification_module_1 = require("../MailNotification/MailNotification.module");
const Mail_module_1 = require("../Mail/Mail.module");
const SMS_module_1 = require("../SMS/SMS.module");
const Features_module_1 = require("../Features/Features.module");
const ChromiumlyTenancy_module_1 = require("../ChromiumlyTenancy/ChromiumlyTenancy.module");
const SaleEstimateSmsNotification_1 = require("./SaleEstimateSmsNotification");
const TemplateInjectable_module_1 = require("../TemplateInjectable/TemplateInjectable.module");
const SaleEstimatePdfTemplate_service_1 = require("../SaleInvoices/queries/SaleEstimatePdfTemplate.service");
const PdfTemplates_module_1 = require("../PdfTemplate/PdfTemplates.module");
const SaleEstimates_types_1 = require("./types/SaleEstimates.types");
const SMS_constants_1 = require("../SMS/SMS.constants");
const SaleEstimatesExportable_1 = require("./SaleEstimatesExportable");
const SaleEstimatesImportable_1 = require("./SaleEstimatesImportable");
const GetSaleEstimateMailState_service_1 = require("./queries/GetSaleEstimateMailState.service");
const GetSaleEstimateMailTemplate_service_1 = require("./queries/GetSaleEstimateMailTemplate.service");
const SaleEstimateAutoIncrementSubscriber_1 = require("./subscribers/SaleEstimateAutoIncrementSubscriber");
const SaleEstimateSmsNotificationSubscriber_1 = require("./subscribers/SaleEstimateSmsNotificationSubscriber");
const BulkDeleteSaleEstimates_service_1 = require("./BulkDeleteSaleEstimates.service");
const ValidateBulkDeleteSaleEstimates_service_1 = require("./ValidateBulkDeleteSaleEstimates.service");
const SendSaleEstimateMail_process_1 = require("./processes/SendSaleEstimateMail.process");
let SaleEstimatesModule = class SaleEstimatesModule {
};
exports.SaleEstimatesModule = SaleEstimatesModule;
exports.SaleEstimatesModule = SaleEstimatesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_1.TenancyModule,
            TenancyDB_module_1.TenancyDatabaseModule,
            DynamicList_module_1.DynamicListModule,
            MailNotification_module_1.MailNotificationModule,
            Mail_module_1.MailModule,
            SMS_module_1.SMSModule,
            Features_module_1.FeaturesModule,
            ChromiumlyTenancy_module_1.ChromiumlyTenancyModule,
            TemplateInjectable_module_1.TemplateInjectableModule,
            PdfTemplates_module_1.PdfTemplatesModule,
            bullmq_1.BullModule.registerQueue({ name: SMS_constants_1.SMS_QUEUE }),
            bullmq_1.BullModule.registerQueue({ name: SaleEstimates_types_1.SendSaleEstimateMailQueue }),
            nestjs_1.BullBoardModule.forFeature({
                name: SaleEstimates_types_1.SendSaleEstimateMailQueue,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
        ],
        controllers: [SaleEstimates_controller_1.SaleEstimatesController],
        providers: [
            AutoIncrementOrders_service_1.AutoIncrementOrdersService,
            BrandingTemplateDTOTransformer_1.BrandingTemplateDTOTransformer,
            SaleEstimateIncrement_service_1.SaleEstimateIncrement,
            CreateSaleEstimate_service_1.CreateSaleEstimate,
            ConvetSaleEstimate_service_1.ConvertSaleEstimate,
            EditSaleEstimate_service_1.EditSaleEstimate,
            DeleteSaleEstimate_service_1.DeleteSaleEstimate,
            GetSaleEstimate_service_1.GetSaleEstimate,
            GetSaleEstimates_service_1.GetSaleEstimatesService,
            GetSaleEstimateState_service_1.GetSaleEstimateState,
            ApproveSaleEstimate_service_1.ApproveSaleEstimateService,
            DeliverSaleEstimate_service_1.DeliverSaleEstimateService,
            RejectSaleEstimate_service_1.RejectSaleEstimateService,
            SaleEstimateValidators_service_1.SaleEstimateValidators,
            ItemsEntries_service_1.ItemsEntriesService,
            BranchesSettings_1.BranchesSettingsService,
            WarehousesSettings_1.WarehousesSettings,
            BranchTransactionDTOTransform_1.BranchTransactionDTOTransformer,
            WarehouseTransactionDTOTransform_1.WarehouseTransactionDTOTransform,
            SaleEstimateDTOTransformer_service_1.SaleEstimateDTOTransformer,
            SaleEstimates_application_1.SaleEstimatesApplication,
            SaleEstimateSmsNotification_1.SaleEstimateSmsNotification,
            SendSaleEstimateMail_1.SendSaleEstimateMail,
            GetSaleEstimatePdf_1.GetSaleEstimatePdf,
            SaleEstimatePdfTemplate_service_1.SaleEstimatePdfTemplate,
            SaleEstimatesExportable_1.SaleEstimatesExportable,
            SaleEstimatesImportable_1.SaleEstimatesImportable,
            GetSaleEstimateMailState_service_1.GetSaleEstimateMailStateService,
            GetSaleEstimateMailTemplate_service_1.GetSaleEstimateMailTemplateService,
            SaleEstimateAutoIncrementSubscriber_1.SaleEstimateAutoIncrementSubscriber,
            SaleEstimateSmsNotificationSubscriber_1.SaleEstimateSmsNotificationSubscriber,
            BulkDeleteSaleEstimates_service_1.BulkDeleteSaleEstimatesService,
            ValidateBulkDeleteSaleEstimates_service_1.ValidateBulkDeleteSaleEstimatesService,
            SendSaleEstimateMail_process_1.SendSaleEstimateMailProcess,
        ],
        exports: [
            SaleEstimatesExportable_1.SaleEstimatesExportable,
            SaleEstimatesImportable_1.SaleEstimatesImportable,
            GetSaleEstimateMailState_service_1.GetSaleEstimateMailStateService,
            GetSaleEstimateMailTemplate_service_1.GetSaleEstimateMailTemplateService,
        ],
    })
], SaleEstimatesModule);
//# sourceMappingURL=SaleEstimates.module.js.map