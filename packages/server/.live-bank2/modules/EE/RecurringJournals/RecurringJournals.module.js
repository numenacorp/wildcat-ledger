"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecurringJournalsModule = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const nestjs_1 = require("@bull-board/nestjs");
const bullMQAdapter_1 = require("@bull-board/api/bullMQAdapter");
const Tenancy_module_1 = require("../../Tenancy/Tenancy.module");
const TenancyDB_module_1 = require("../../Tenancy/TenancyDB/TenancyDB.module");
const Tenancy_module_2 = require("../../Tenancy/TenancyModels/Tenancy.module");
const DynamicList_module_1 = require("../../DynamicListing/DynamicList.module");
const ManualJournals_module_1 = require("../../ManualJournals/ManualJournals.module");
const TrackingCategories_module_1 = require("../../TrackingCategories/TrackingCategories.module");
const Branches_module_1 = require("../../Branches/Branches.module");
const AutoIncrementOrders_module_1 = require("../../AutoIncrementOrders/AutoIncrementOrders.module");
const Features_module_1 = require("../../Features/Features.module");
const SystemModels_module_1 = require("../../System/SystemModels/SystemModels.module");
const UserTenant_model_1 = require("../../System/models/UserTenant.model");
const RecurringJournal_1 = require("./models/RecurringJournal");
const RecurringJournalEntry_1 = require("./models/RecurringJournalEntry");
const RecurringJournalEntryTrackingCategory_1 = require("./models/RecurringJournalEntryTrackingCategory");
const RecurringJournals_controller_1 = require("./RecurringJournals.controller");
const RecurringJournals_application_1 = require("./RecurringJournals.application");
const RecurringJournalDTOTransformer_service_1 = require("./commands/RecurringJournalDTOTransformer.service");
const RecurringJournalValidators_service_1 = require("./commands/RecurringJournalValidators.service");
const CreateRecurringJournal_service_1 = require("./commands/CreateRecurringJournal.service");
const EditRecurringJournal_service_1 = require("./commands/EditRecurringJournal.service");
const DeleteRecurringJournal_service_1 = require("./commands/DeleteRecurringJournal.service");
const PauseRecurringJournal_service_1 = require("./commands/PauseRecurringJournal.service");
const ResumeRecurringJournal_service_1 = require("./commands/ResumeRecurringJournal.service");
const GenerateRecurringJournal_service_1 = require("./commands/GenerateRecurringJournal.service");
const GenerateDueRecurringJournals_service_1 = require("./commands/GenerateDueRecurringJournals.service");
const GetRecurringJournals_service_1 = require("./queries/GetRecurringJournals.service");
const GetRecurringJournal_service_1 = require("./queries/GetRecurringJournal.service");
const GetRecurringJournalJournals_service_1 = require("./queries/GetRecurringJournalJournals.service");
const RecurringJournalsQueue_service_1 = require("./services/RecurringJournalsQueue.service");
const ScanRecurringJournals_service_1 = require("./services/ScanRecurringJournals.service");
const RecurringJournalsBootstrap_service_1 = require("./services/RecurringJournalsBootstrap.service");
const RecurringJournals_processor_1 = require("./processors/RecurringJournals.processor");
const RecurringJournalsFeatureGuard_1 = require("./RecurringJournalsFeatureGuard");
const RecurringJournal_types_1 = require("./RecurringJournal.types");
const models = [
    (0, Tenancy_module_2.RegisterTenancyModel)(RecurringJournal_1.RecurringJournal),
    (0, Tenancy_module_2.RegisterTenancyModel)(RecurringJournalEntry_1.RecurringJournalEntry),
    (0, Tenancy_module_2.RegisterTenancyModel)(RecurringJournalEntryTrackingCategory_1.RecurringJournalEntryTrackingCategory),
];
let RecurringJournalsModule = class RecurringJournalsModule {
};
exports.RecurringJournalsModule = RecurringJournalsModule;
exports.RecurringJournalsModule = RecurringJournalsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            ...models,
            Tenancy_module_1.TenancyModule,
            TenancyDB_module_1.TenancyDatabaseModule,
            DynamicList_module_1.DynamicListModule,
            ManualJournals_module_1.ManualJournalsModule,
            TrackingCategories_module_1.TrackingCategoriesModule,
            Branches_module_1.BranchesModule,
            AutoIncrementOrders_module_1.AutoIncrementOrdersModule,
            Features_module_1.FeaturesModule,
            bullmq_1.BullModule.registerQueue({ name: RecurringJournal_types_1.RECURRING_JOURNALS_QUEUE }),
            nestjs_1.BullBoardModule.forFeature({
                name: RecurringJournal_types_1.RECURRING_JOURNALS_QUEUE,
                adapter: bullMQAdapter_1.BullMQAdapter,
            }),
        ],
        controllers: [RecurringJournals_controller_1.RecurringJournalsController],
        providers: [
            (0, SystemModels_module_1.InjectSystemModel)(UserTenant_model_1.UserTenant),
            RecurringJournalValidators_service_1.RecurringJournalValidators,
            RecurringJournalDTOTransformer_service_1.RecurringJournalDTOTransformer,
            CreateRecurringJournal_service_1.CreateRecurringJournal,
            EditRecurringJournal_service_1.EditRecurringJournal,
            DeleteRecurringJournal_service_1.DeleteRecurringJournal,
            PauseRecurringJournal_service_1.PauseRecurringJournal,
            ResumeRecurringJournal_service_1.ResumeRecurringJournal,
            GenerateRecurringJournal_service_1.GenerateRecurringJournal,
            GenerateDueRecurringJournals_service_1.GenerateDueRecurringJournals,
            GetRecurringJournals_service_1.GetRecurringJournals,
            GetRecurringJournal_service_1.GetRecurringJournal,
            GetRecurringJournalJournals_service_1.GetRecurringJournalJournals,
            RecurringJournalsQueue_service_1.RecurringJournalsQueue,
            ScanRecurringJournals_service_1.ScanRecurringJournals,
            RecurringJournalsBootstrap_service_1.RecurringJournalsBootstrap,
            RecurringJournals_processor_1.RecurringJournalsProcessor,
            RecurringJournalsFeatureGuard_1.RecurringJournalsFeatureGuard,
            RecurringJournals_application_1.RecurringJournalsApplication,
        ],
    })
], RecurringJournalsModule);
//# sourceMappingURL=RecurringJournals.module.js.map