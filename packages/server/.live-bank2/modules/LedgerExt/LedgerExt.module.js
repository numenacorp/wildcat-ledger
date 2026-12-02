"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LedgerExtModule = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const Organization_types_1 = require("../Organization/Organization.types");
const Tenancy_module_1 = require("../Tenancy/Tenancy.module");
const TenancyDB_module_1 = require("../Tenancy/TenancyDB/TenancyDB.module");
const ExtUnitOfWork_service_1 = require("./common/ExtUnitOfWork.service");
const ExternalIds_service_1 = require("./common/ExternalIds.service");
const ExtMetadata_service_1 = require("./common/ExtMetadata.service");
const ExtDocuments_service_1 = require("./common/ExtDocuments.service");
const ExtLines_service_1 = require("./common/ExtLines.service");
const ExtSettings_service_1 = require("./common/ExtSettings.service");
const ExtServiceLocator_service_1 = require("./common/ExtServiceLocator.service");
const ExtAccountTree_service_1 = require("./Accounts/ExtAccountTree.service");
const ProvisionWorkspace_service_1 = require("./Workspaces/ProvisionWorkspace.service");
const LedgerWorkspaces_service_1 = require("./Workspaces/LedgerWorkspaces.service");
const LedgerWorkspaces_controller_1 = require("./Workspaces/LedgerWorkspaces.controller");
const LedgerWorkspace_guard_1 = require("./Workspaces/LedgerWorkspace.guard");
const LedgerRows_service_1 = require("./common/LedgerRows.service");
const LedgerAccounts_service_1 = require("./Accounts/LedgerAccounts.service");
const LedgerAccounts_controller_1 = require("./Accounts/LedgerAccounts.controller");
const ExtSequences_service_1 = require("./common/ExtSequences.service");
const ExtTracking_service_1 = require("./Tracking/ExtTracking.service");
const Plaid_module_1 = require("../Plaid/Plaid.module");
const LedgerBank_controller_1 = require("./Bank/LedgerBank.controller");
const LedgerBankAccounts_service_1 = require("./Bank/LedgerBankAccounts.service");
const LedgerBankLines_service_1 = require("./Bank/LedgerBankLines.service");
const SimulatedBank_controller_1 = require("./Bank/SimulatedBank.controller");
const OpeningEntries_service_1 = require("./Books/OpeningEntries.service");
const LedgerFixedAssets_service_1 = require("./Books/LedgerFixedAssets.service");
const LedgerLoans_service_1 = require("./Books/LedgerLoans.service");
const LedgerOpeningBalances_service_1 = require("./Books/LedgerOpeningBalances.service");
const LedgerBooks_controller_1 = require("./Books/LedgerBooks.controller");
const LedgerTrackingCategories_service_1 = require("./Tracking/LedgerTrackingCategories.service");
const LedgerTrackingLinks_service_1 = require("./Tracking/LedgerTrackingLinks.service");
const LedgerTracking_controller_1 = require("./Tracking/LedgerTracking.controller");
const ExtLock_service_1 = require("./Lock/ExtLock.service");
const LedgerManualJournals_service_1 = require("./ManualJournals/LedgerManualJournals.service");
const LedgerManualJournals_controller_1 = require("./ManualJournals/LedgerManualJournals.controller");
const LedgerEntries_service_1 = require("./Entries/LedgerEntries.service");
const LedgerEntries_controller_1 = require("./Entries/LedgerEntries.controller");
const LedgerSettings_controller_1 = require("./Settings/LedgerSettings.controller");
const LedgerPostings_service_1 = require("./common/LedgerPostings.service");
const ExtMarkedAccounts_service_1 = require("./Accounts/ExtMarkedAccounts.service");
const ExtParties_service_1 = require("./Trade/ExtParties.service");
const TradeLedger_service_1 = require("./Trade/TradeLedger.service");
const CreditApplications_service_1 = require("./Trade/CreditApplications.service");
const LedgerCredits_controller_1 = require("./Trade/LedgerCredits.controller");
const TradePaymentViews_service_1 = require("./Trade/TradePaymentViews.service");
const TradeDocuments_service_1 = require("./Trade/TradeDocuments.service");
const TradePayments_service_1 = require("./Trade/TradePayments.service");
const LedgerInvoicePdf_service_1 = require("./Trade/LedgerInvoicePdf.service");
const LedgerVendors_controller_1 = require("./Trade/LedgerVendors.controller");
const LedgerBills_controller_1 = require("./Trade/LedgerBills.controller");
const ExtAudit_service_1 = require("./common/ExtAudit.service");
const LedgerAudit_controller_1 = require("./Audit/LedgerAudit.controller");
const shared = [
    ExtAudit_service_1.ExtAuditService,
    ExtUnitOfWork_service_1.ExtUnitOfWork,
    ExternalIds_service_1.ExternalIdsService,
    ExtMetadata_service_1.ExtMetadataService,
    ExtDocuments_service_1.ExtDocumentsService,
    ExtLines_service_1.ExtLinesService,
    ExtSettings_service_1.ExtSettingsService,
    ExtServiceLocator_service_1.ExtServiceLocator,
    ExtAccountTree_service_1.ExtAccountTreeService,
    LedgerRows_service_1.LedgerRowsService,
    ExtSequences_service_1.ExtSequencesService,
    LedgerPostings_service_1.LedgerPostingsService,
    ExtMarkedAccounts_service_1.ExtMarkedAccountsService,
];
let LedgerExtModule = class LedgerExtModule {
};
exports.LedgerExtModule = LedgerExtModule;
exports.LedgerExtModule = LedgerExtModule = __decorate([
    (0, common_1.Module)({
        imports: [
            Tenancy_module_1.TenancyModule,
            TenancyDB_module_1.TenancyDatabaseModule,
            Plaid_module_1.PlaidModule,
            bullmq_1.BullModule.registerQueue({ name: Organization_types_1.OrganizationBuildQueue }),
        ],
        controllers: [
            LedgerAudit_controller_1.LedgerAuditController,
            LedgerWorkspaces_controller_1.LedgerWorkspacesController,
            LedgerEntries_controller_1.LedgerEntriesController,
            LedgerAccounts_controller_1.LedgerAccountsController,
            LedgerManualJournals_controller_1.LedgerManualJournalsController,
            LedgerSettings_controller_1.LedgerSettingsController,
            LedgerSettings_controller_1.LedgerLockExceptionsController,
            LedgerVendors_controller_1.LedgerVendorsController,
            LedgerVendors_controller_1.LedgerCustomersController,
            LedgerBills_controller_1.LedgerBillPaymentsController,
            LedgerBills_controller_1.LedgerBillsController,
            LedgerCredits_controller_1.LedgerVendorCreditsController,
            LedgerCredits_controller_1.LedgerCreditNotesController,
            LedgerCredits_controller_1.LedgerCreditApplicationsController,
            LedgerBills_controller_1.LedgerInvoicePaymentsController,
            LedgerBills_controller_1.LedgerInvoicesController,
            LedgerTracking_controller_1.LedgerTrackingCategoriesController,
            LedgerTracking_controller_1.LedgerTrackingLinksController,
            LedgerBooks_controller_1.LedgerFixedAssetsController,
            LedgerBooks_controller_1.LedgerLoansController,
            LedgerBooks_controller_1.LedgerOpeningBalancesController,
            LedgerBank_controller_1.LedgerBankController,
            SimulatedBank_controller_1.SimulatedBankController,
        ],
        providers: [
            ...shared,
            ProvisionWorkspace_service_1.ProvisionWorkspaceService,
            LedgerWorkspaces_service_1.LedgerWorkspacesService,
            LedgerWorkspace_guard_1.LedgerWorkspaceGuard,
            LedgerAccounts_service_1.LedgerAccountsService,
            ExtTracking_service_1.ExtTrackingService,
            ExtLock_service_1.ExtLockService,
            LedgerManualJournals_service_1.LedgerManualJournalsService,
            LedgerEntries_service_1.LedgerEntriesService,
            ExtParties_service_1.ExtPartiesService,
            TradeLedger_service_1.TradeLedgerService,
            CreditApplications_service_1.CreditApplicationsService,
            TradePaymentViews_service_1.TradePaymentViewsService,
            TradeDocuments_service_1.TradeDocumentsService,
            TradePayments_service_1.TradePaymentsService,
            LedgerInvoicePdf_service_1.LedgerInvoicePdfService,
            LedgerTrackingCategories_service_1.LedgerTrackingCategoriesService,
            LedgerTrackingLinks_service_1.LedgerTrackingLinksService,
            OpeningEntries_service_1.OpeningEntriesService,
            LedgerFixedAssets_service_1.LedgerFixedAssetsService,
            LedgerLoans_service_1.LedgerLoansService,
            LedgerOpeningBalances_service_1.LedgerOpeningBalancesService,
            LedgerBankAccounts_service_1.LedgerBankAccountsService,
            LedgerBankLines_service_1.LedgerBankLinesService,
        ],
        exports: [...shared],
    })
], LedgerExtModule);
//# sourceMappingURL=LedgerExt.module.js.map