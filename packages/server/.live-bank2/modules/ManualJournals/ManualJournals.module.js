"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ManualJournalsModule = void 0;
const common_1 = require("@nestjs/common");
const CreateManualJournal_service_1 = require("./commands/CreateManualJournal.service");
const EditManualJournal_service_1 = require("./commands/EditManualJournal.service");
const DeleteManualJournal_service_1 = require("./commands/DeleteManualJournal.service");
const PublishManualJournal_service_1 = require("./commands/PublishManualJournal.service");
const CommandManualJournalValidators_service_1 = require("./commands/CommandManualJournalValidators.service");
const AutoIncrementManualJournal_service_1 = require("./commands/AutoIncrementManualJournal.service");
const ManualJournalDTOTransformer_service_1 = require("../Branches/integrations/ManualJournals/ManualJournalDTOTransformer.service");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const AutoIncrementOrders_service_1 = require("../AutoIncrementOrders/AutoIncrementOrders.service");
const Branches_module_1 = require("../Branches/Branches.module");
const TrackingCategories_module_1 = require("../TrackingCategories/TrackingCategories.module");
const ManualJournals_controller_1 = require("./ManualJournals.controller");
const ManualJournalsApplication_service_1 = require("./ManualJournalsApplication.service");
const GetManualJournal_service_1 = require("./queries/GetManualJournal.service");
const ManualJournalGLEntriesSubscriber_1 = require("./commands/ManualJournalGLEntriesSubscriber");
const ManualJournalGLEntries_1 = require("./commands/ManualJournalGLEntries");
const Ledger_module_1 = require("../Ledger/Ledger.module");
const ManualJournalExportable_1 = require("./commands/ManualJournalExportable");
const ManualJournalsImport_1 = require("./commands/ManualJournalsImport");
const GetManualJournals_service_1 = require("./queries/GetManualJournals.service");
const DynamicList_module_1 = require("../DynamicListing/DynamicList.module");
const BulkDeleteManualJournals_service_1 = require("./BulkDeleteManualJournals.service");
const ValidateBulkDeleteManualJournals_service_1 = require("./ValidateBulkDeleteManualJournals.service");
let ManualJournalsModule = class ManualJournalsModule {
};
exports.ManualJournalsModule = ManualJournalsModule;
exports.ManualJournalsModule = ManualJournalsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_1.TenancyModule,
            Branches_module_1.BranchesModule,
            TrackingCategories_module_1.TrackingCategoriesModule,
            Ledger_module_1.LedgerModule,
            DynamicList_module_1.DynamicListModule,
        ],
        controllers: [ManualJournals_controller_1.ManualJournalsController],
        providers: [
            CreateManualJournal_service_1.CreateManualJournalService,
            EditManualJournal_service_1.EditManualJournal,
            DeleteManualJournal_service_1.DeleteManualJournalService,
            PublishManualJournal_service_1.PublishManualJournal,
            CommandManualJournalValidators_service_1.CommandManualJournalValidators,
            AutoIncrementManualJournal_service_1.AutoIncrementManualJournal,
            CommandManualJournalValidators_service_1.CommandManualJournalValidators,
            ManualJournalDTOTransformer_service_1.ManualJournalBranchesDTOTransformer,
            AutoIncrementOrders_service_1.AutoIncrementOrdersService,
            ManualJournalsApplication_service_1.ManualJournalsApplication,
            GetManualJournal_service_1.GetManualJournal,
            GetManualJournals_service_1.GetManualJournals,
            ManualJournalGLEntries_1.ManualJournalGLEntries,
            ManualJournalGLEntriesSubscriber_1.ManualJournalWriteGLSubscriber,
            ManualJournalExportable_1.ManualJournalsExportable,
            ManualJournalsImport_1.ManualJournalImportable,
            BulkDeleteManualJournals_service_1.BulkDeleteManualJournalsService,
            ValidateBulkDeleteManualJournals_service_1.ValidateBulkDeleteManualJournalsService,
        ],
        exports: [
            ManualJournalExportable_1.ManualJournalsExportable,
            ManualJournalsImport_1.ManualJournalImportable,
            CreateManualJournal_service_1.CreateManualJournalService,
            CommandManualJournalValidators_service_1.CommandManualJournalValidators,
        ],
    })
], ManualJournalsModule);
//# sourceMappingURL=ManualJournals.module.js.map