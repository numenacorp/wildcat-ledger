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
exports.GenerateRecurringJournal = void 0;
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const UnitOfWork_service_1 = require("../../../Tenancy/TenancyDB/UnitOfWork.service");
const ServiceError_1 = require("../../../Items/ServiceError");
const AutoIncrementOrders_service_1 = require("../../../AutoIncrementOrders/AutoIncrementOrders.service");
const CreateManualJournal_service_1 = require("../../../ManualJournals/commands/CreateManualJournal.service");
const ManualJournal_1 = require("../../../ManualJournals/models/ManualJournal");
const RecurringJournal_1 = require("../models/RecurringJournal");
const RecurringJournal_types_1 = require("../RecurringJournal.types");
const recurrence_1 = require("../../../../utils/recurrence");
let GenerateRecurringJournal = class GenerateRecurringJournal {
    constructor(createManualJournal, autoIncrementOrders, tenancyContext, uow, recurringJournalModel, manualJournalModel) {
        this.createManualJournal = createManualJournal;
        this.autoIncrementOrders = autoIncrementOrders;
        this.tenancyContext = tenancyContext;
        this.uow = uow;
        this.recurringJournalModel = recurringJournalModel;
        this.manualJournalModel = manualJournalModel;
    }
    async generateDueJournals(recurringJournalId, today, limit = 100) {
        let generatedCount = 0;
        for (let index = 0; index < limit; index++) {
            const result = await this.generateScheduledOccurrence(recurringJournalId, today);
            if (!result) {
                break;
            }
            if (result.generated) {
                generatedCount++;
            }
        }
        return generatedCount;
    }
    async generateScheduledOccurrence(recurringJournalId, today) {
        return this.uow.withTransaction(async (trx) => {
            const recurringJournal = await this.recurringJournalModel()
                .query(trx)
                .findById(recurringJournalId)
                .forUpdate()
                .withGraphFetched('entries.trackingCategories')
                .throwIfNotFound();
            if (recurringJournal.status !== RecurringJournal_types_1.RecurringJournalStatus.Active ||
                !recurringJournal.nextJournalDate ||
                recurringJournal.nextJournalDate > today) {
                return null;
            }
            const occurrenceDate = recurringJournal.nextJournalDate;
            const existingJournal = await this.manualJournalModel()
                .query(trx)
                .findOne({
                recurringJournalId,
                recurringJournalDate: occurrenceDate,
            });
            if (existingJournal) {
                await this.advanceSchedule(recurringJournal, occurrenceDate, trx, false);
                return { generated: false };
            }
            const journalNumber = await this.getNextJournalNumber();
            const journalDTO = this.buildManualJournalDTO(recurringJournal, occurrenceDate, journalNumber);
            const manualJournal = await this.createManualJournal.makeJournalEntries(journalDTO, trx);
            await this.manualJournalModel()
                .query(trx)
                .patchAndFetchById(manualJournal.id, {
                recurringJournalId,
                recurringJournalDate: occurrenceDate,
            });
            await this.advanceSchedule(recurringJournal, occurrenceDate, trx, true);
            return {
                generated: true,
                manualJournalId: manualJournal.id,
                journalDate: occurrenceDate,
            };
        });
    }
    async generateNow(recurringJournalId) {
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const today = (0, recurrence_1.getTodayDate)(tenantMetadata?.timezone);
        return this.uow.withTransaction(async (trx) => {
            const recurringJournal = await this.recurringJournalModel()
                .query(trx)
                .findById(recurringJournalId)
                .forUpdate()
                .withGraphFetched('entries.trackingCategories')
                .throwIfNotFound();
            const journalNumber = await this.getNextJournalNumber();
            const journalDTO = this.buildManualJournalDTO(recurringJournal, today, journalNumber);
            const manualJournal = await this.createManualJournal.makeJournalEntries(journalDTO, trx);
            return this.manualJournalModel()
                .query(trx)
                .patchAndFetchById(manualJournal.id, {
                recurringJournalId,
                recurringJournalDate: null,
            });
        });
    }
    buildManualJournalDTO(recurringJournal, journalDate, journalNumber) {
        return {
            date: journalDate,
            journalNumber,
            journalType: recurringJournal.journalType || 'Journal',
            basis: recurringJournal.basis,
            reference: recurringJournal.reference,
            description: recurringJournal.description,
            currencyCode: recurringJournal.currencyCode,
            exchangeRate: recurringJournal.exchangeRate,
            branchId: recurringJournal.branchId ?? undefined,
            publish: !!recurringJournal.autoPublish,
            entries: (recurringJournal.entries || []).map((entry, index) => ({
                index: entry.index ?? index + 1,
                credit: Number(entry.credit) || 0,
                debit: Number(entry.debit) || 0,
                accountId: entry.accountId,
                note: entry.note,
                contactId: entry.contactId,
                branchId: entry.branchId ?? recurringJournal.branchId ?? undefined,
                projectId: entry.projectId,
                trackingCategories: (entry.trackingCategories ?? []).map((assignment) => ({
                    categoryId: assignment.categoryId,
                    optionId: assignment.optionId,
                })),
            })),
        };
    }
    async getNextJournalNumber() {
        const journalNumber = await this.autoIncrementOrders.getNextTransactionNumber('manual_journals');
        if (!journalNumber) {
            throw new ServiceError_1.ServiceError(RecurringJournal_types_1.ERRORS.RECURRING_JOURNAL_AUTO_INCREMENT_REQUIRED, 'Recurring journals require auto-increment journal numbers. Enable auto-increment in the manual journal settings first.');
        }
        return journalNumber;
    }
    async advanceSchedule(recurringJournal, occurrenceDate, trx, incrementCount) {
        const occurrencesCount = Number(recurringJournal.occurrencesCount) + (incrementCount ? 1 : 0);
        let nextJournalDate = (0, recurrence_1.addOccurrence)(occurrenceDate, recurringJournal.startDate, recurringJournal.frequency, recurringJournal.repeatInterval);
        const reachedEndDate = !!recurringJournal.endDate && nextJournalDate > recurringJournal.endDate;
        const reachedMaxOccurrences = recurringJournal.maxOccurrences != null &&
            occurrencesCount >= Number(recurringJournal.maxOccurrences);
        const isCompleted = reachedEndDate || reachedMaxOccurrences;
        if (isCompleted) {
            nextJournalDate = null;
        }
        await this.recurringJournalModel()
            .query(trx)
            .patchAndFetchById(recurringJournal.id, {
            occurrencesCount,
            lastJournalDate: occurrenceDate,
            nextJournalDate,
            status: isCompleted
                ? RecurringJournal_types_1.RecurringJournalStatus.Completed
                : RecurringJournal_types_1.RecurringJournalStatus.Active,
            failureCount: 0,
            lastError: null,
        });
    }
};
exports.GenerateRecurringJournal = GenerateRecurringJournal;
exports.GenerateRecurringJournal = GenerateRecurringJournal = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(RecurringJournal_1.RecurringJournal.name)),
    __param(5, (0, common_1.Inject)(ManualJournal_1.ManualJournal.name)),
    __metadata("design:paramtypes", [CreateManualJournal_service_1.CreateManualJournalService,
        AutoIncrementOrders_service_1.AutoIncrementOrdersService,
        TenancyContext_service_1.TenancyContext,
        UnitOfWork_service_1.UnitOfWork, Function, Function])
], GenerateRecurringJournal);
//# sourceMappingURL=GenerateRecurringJournal.service.js.map