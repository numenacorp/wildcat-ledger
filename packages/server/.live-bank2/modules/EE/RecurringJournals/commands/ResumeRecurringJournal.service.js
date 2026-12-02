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
exports.ResumeRecurringJournal = void 0;
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const UnitOfWork_service_1 = require("../../../Tenancy/TenancyDB/UnitOfWork.service");
const ServiceError_1 = require("../../../Items/ServiceError");
const ManualJournal_1 = require("../../../ManualJournals/models/ManualJournal");
const RecurringJournal_1 = require("../models/RecurringJournal");
const RecurringJournalValidators_service_1 = require("./RecurringJournalValidators.service");
const RecurringJournal_types_1 = require("../RecurringJournal.types");
const recurrence_1 = require("../../../../utils/recurrence");
let ResumeRecurringJournal = class ResumeRecurringJournal {
    constructor(validators, tenancyContext, uow, recurringJournalModel, manualJournalModel) {
        this.validators = validators;
        this.tenancyContext = tenancyContext;
        this.uow = uow;
        this.recurringJournalModel = recurringJournalModel;
        this.manualJournalModel = manualJournalModel;
    }
    async resumeRecurringJournal(recurringJournalId) {
        const recurringJournal = await this.recurringJournalModel()
            .query()
            .findById(recurringJournalId)
            .throwIfNotFound();
        this.validators.validateCanResume(recurringJournal);
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const today = (0, recurrence_1.getTodayDate)(tenantMetadata?.timezone);
        let nextJournalDate = (0, recurrence_1.getFirstOccurrenceOnOrAfter)(recurringJournal.startDate, today, recurringJournal.frequency, recurringJournal.repeatInterval, recurringJournal.endDate);
        if (!nextJournalDate) {
            throw new ServiceError_1.ServiceError(RecurringJournal_types_1.ERRORS.RECURRING_JOURNAL_END_CONDITION_REACHED);
        }
        for (let index = 0; index < 10000; index++) {
            const existingJournal = await this.manualJournalModel().query().findOne({
                recurringJournalId,
                recurringJournalDate: nextJournalDate,
            });
            if (!existingJournal) {
                break;
            }
            nextJournalDate = (0, recurrence_1.addOccurrence)(nextJournalDate, recurringJournal.startDate, recurringJournal.frequency, recurringJournal.repeatInterval);
            if (recurringJournal.endDate &&
                nextJournalDate > recurringJournal.endDate) {
                throw new ServiceError_1.ServiceError(RecurringJournal_types_1.ERRORS.RECURRING_JOURNAL_END_CONDITION_REACHED);
            }
        }
        return this.uow.withTransaction(async (trx) => {
            return this.recurringJournalModel()
                .query(trx)
                .patchAndFetchById(recurringJournalId, {
                status: RecurringJournal_types_1.RecurringJournalStatus.Active,
                nextJournalDate,
                failureCount: 0,
                lastError: null,
            });
        });
    }
};
exports.ResumeRecurringJournal = ResumeRecurringJournal;
exports.ResumeRecurringJournal = ResumeRecurringJournal = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(RecurringJournal_1.RecurringJournal.name)),
    __param(4, (0, common_1.Inject)(ManualJournal_1.ManualJournal.name)),
    __metadata("design:paramtypes", [RecurringJournalValidators_service_1.RecurringJournalValidators,
        TenancyContext_service_1.TenancyContext,
        UnitOfWork_service_1.UnitOfWork, Function, Function])
], ResumeRecurringJournal);
//# sourceMappingURL=ResumeRecurringJournal.service.js.map