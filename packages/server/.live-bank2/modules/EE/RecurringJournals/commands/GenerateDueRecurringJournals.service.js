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
var GenerateDueRecurringJournals_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GenerateDueRecurringJournals = exports.MAX_CONSECUTIVE_FAILURES = exports.MAX_OCCURRENCES_PER_PROFILE_RUN = exports.MAX_PROFILES_PER_TENANT_RUN = void 0;
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const FeaturesManager_1 = require("../../../Features/FeaturesManager");
const Features_1 = require("../../../../common/types/Features");
const RecurringJournal_1 = require("../models/RecurringJournal");
const GenerateRecurringJournal_service_1 = require("./GenerateRecurringJournal.service");
const RecurringJournal_types_1 = require("../RecurringJournal.types");
const recurrence_1 = require("../../../../utils/recurrence");
exports.MAX_PROFILES_PER_TENANT_RUN = 100;
exports.MAX_OCCURRENCES_PER_PROFILE_RUN = 100;
exports.MAX_CONSECUTIVE_FAILURES = 5;
let GenerateDueRecurringJournals = GenerateDueRecurringJournals_1 = class GenerateDueRecurringJournals {
    constructor(generateRecurringJournal, tenancyContext, featuresManager, recurringJournalModel) {
        this.generateRecurringJournal = generateRecurringJournal;
        this.tenancyContext = tenancyContext;
        this.featuresManager = featuresManager;
        this.recurringJournalModel = recurringJournalModel;
        this.logger = new common_1.Logger(GenerateDueRecurringJournals_1.name);
    }
    async generateDueJournals() {
        const isFeatureEnabled = await this.featuresManager.accessible(Features_1.Features.RECURRING_JOURNALS);
        if (!isFeatureEnabled) {
            return;
        }
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const today = (0, recurrence_1.getTodayDate)(tenantMetadata?.timezone);
        const dueProfiles = await this.recurringJournalModel()
            .query()
            .modify('due', today)
            .orderBy('next_journal_date', 'ASC')
            .limit(exports.MAX_PROFILES_PER_TENANT_RUN);
        for (const profile of dueProfiles) {
            try {
                await this.generateRecurringJournal.generateDueJournals(profile.id, today, exports.MAX_OCCURRENCES_PER_PROFILE_RUN);
            }
            catch (error) {
                await this.handleProfileFailure(profile.id, error);
            }
        }
    }
    async handleProfileFailure(recurringJournalId, error) {
        const message = error?.message ||
            error?.errorType ||
            'Failed to generate journal.';
        this.logger.error(`Recurring journal ${recurringJournalId} failed: ${message}`, error instanceof Error ? error.stack : undefined);
        const profile = await this.recurringJournalModel()
            .query()
            .findById(recurringJournalId);
        if (!profile) {
            return;
        }
        const failureCount = Number(profile.failureCount) + 1;
        const shouldPause = failureCount >= exports.MAX_CONSECUTIVE_FAILURES;
        await this.recurringJournalModel()
            .query()
            .patchAndFetchById(recurringJournalId, {
            failureCount,
            lastError: message,
            status: shouldPause ? RecurringJournal_types_1.RecurringJournalStatus.Paused : profile.status,
        });
    }
};
exports.GenerateDueRecurringJournals = GenerateDueRecurringJournals;
exports.GenerateDueRecurringJournals = GenerateDueRecurringJournals = GenerateDueRecurringJournals_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(RecurringJournal_1.RecurringJournal.name)),
    __metadata("design:paramtypes", [GenerateRecurringJournal_service_1.GenerateRecurringJournal,
        TenancyContext_service_1.TenancyContext,
        FeaturesManager_1.FeaturesManager, Function])
], GenerateDueRecurringJournals);
//# sourceMappingURL=GenerateDueRecurringJournals.service.js.map