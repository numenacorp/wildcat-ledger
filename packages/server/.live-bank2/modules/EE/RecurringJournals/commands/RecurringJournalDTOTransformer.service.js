"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecurringJournalDTOTransformer = void 0;
const common_1 = require("@nestjs/common");
const A = require("fp-ts/Array");
const F = require("fp-ts/function");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const BranchesSettings_1 = require("../../../Branches/BranchesSettings");
const Branch_model_1 = require("../../../Branches/models/Branch.model");
const associate_item_entries_index_1 = require("../../../../utils/associate-item-entries-index");
const transformManualJournalEntry_1 = require("../../../ManualJournals/commands/transformManualJournalEntry");
const RecurringJournal_types_1 = require("../RecurringJournal.types");
let RecurringJournalDTOTransformer = class RecurringJournalDTOTransformer {
    constructor(tenancyContext, branchesSettings, branchModel) {
        this.tenancyContext = tenancyContext;
        this.branchesSettings = branchesSettings;
        this.branchModel = branchModel;
    }
    async transformDTOToModel(recurringJournalDTO, nextJournalDate, status = RecurringJournal_types_1.RecurringJournalStatus.Active) {
        const tenant = await this.tenancyContext.getTenant(true);
        const authorizedUser = await this.tenancyContext.getSystemUser();
        const entries = F.pipe(recurringJournalDTO.entries, A.map(transformManualJournalEntry_1.transformManualJournalEntry), associate_item_entries_index_1.assocItemEntriesDefaultIndex);
        const branchId = await this.resolveBranchId(recurringJournalDTO.branchId);
        const entriesWithBranch = entries.map((entry) => ({
            ...entry,
            branchId: entry.branchId ?? branchId,
        }));
        return {
            profileName: recurringJournalDTO.profileName,
            reference: recurringJournalDTO.reference ?? null,
            description: recurringJournalDTO.description ?? null,
            journalType: recurringJournalDTO.journalType || 'Journal',
            basis: recurringJournalDTO.basis ?? null,
            currencyCode: recurringJournalDTO.currencyCode || tenant?.metadata?.baseCurrency,
            exchangeRate: recurringJournalDTO.exchangeRate || 1,
            branchId: branchId ?? null,
            userId: authorizedUser.id,
            status,
            frequency: recurringJournalDTO.frequency,
            repeatInterval: recurringJournalDTO.repeatInterval || 1,
            startDate: recurringJournalDTO.startDate,
            endDate: recurringJournalDTO.endDate ?? null,
            maxOccurrences: recurringJournalDTO.maxOccurrences ?? null,
            occurrencesCount: 0,
            nextJournalDate,
            lastJournalDate: null,
            autoPublish: recurringJournalDTO.autoPublish ?? false,
            failureCount: 0,
            lastError: null,
            entries: entriesWithBranch,
        };
    }
    async resolveBranchId(branchId) {
        if (branchId) {
            return branchId;
        }
        const isBranchesActive = await this.branchesSettings.isMultiBranchesActive();
        if (!isBranchesActive) {
            return undefined;
        }
        const primaryBranch = await this.branchModel()
            .query()
            .modify('isPrimary')
            .first();
        const branch = primaryBranch ??
            (await this.branchModel().query().orderBy('id', 'ASC').first());
        return branch?.id;
    }
};
exports.RecurringJournalDTOTransformer = RecurringJournalDTOTransformer;
exports.RecurringJournalDTOTransformer = RecurringJournalDTOTransformer = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(Branch_model_1.Branch.name)),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext,
        BranchesSettings_1.BranchesSettingsService, Function])
], RecurringJournalDTOTransformer);
//# sourceMappingURL=RecurringJournalDTOTransformer.service.js.map