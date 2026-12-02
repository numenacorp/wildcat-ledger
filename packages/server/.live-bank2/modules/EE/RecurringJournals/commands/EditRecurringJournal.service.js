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
exports.EditRecurringJournal = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const UnitOfWork_service_1 = require("../../../Tenancy/TenancyDB/UnitOfWork.service");
const RecurringJournal_1 = require("../models/RecurringJournal");
const RecurringJournalDTOTransformer_service_1 = require("./RecurringJournalDTOTransformer.service");
const RecurringJournalValidators_service_1 = require("./RecurringJournalValidators.service");
const RecurringJournal_types_1 = require("../RecurringJournal.types");
const recurrence_1 = require("../../../../utils/recurrence");
let EditRecurringJournal = class EditRecurringJournal {
    constructor(validators, transformerDTO, tenancyContext, uow, recurringJournalModel) {
        this.validators = validators;
        this.transformerDTO = transformerDTO;
        this.tenancyContext = tenancyContext;
        this.uow = uow;
        this.recurringJournalModel = recurringJournalModel;
    }
    async editRecurringJournal(recurringJournalId, recurringJournalDTO) {
        this.validators.validateProfileName(recurringJournalDTO.profileName);
        this.validators.validateDateRange(recurringJournalDTO.startDate, recurringJournalDTO.endDate);
        await this.validators.validateAutoIncrement();
        const oldRecurringJournal = await this.recurringJournalModel()
            .query()
            .findById(recurringJournalId)
            .withGraphFetched('entries')
            .throwIfNotFound();
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const today = (0, recurrence_1.getTodayDate)(tenantMetadata?.timezone);
        await this.validators.validateEntries(recurringJournalDTO, tenantMetadata?.baseCurrency);
        const scheduleChanged = oldRecurringJournal.startDate !== recurringJournalDTO.startDate ||
            oldRecurringJournal.frequency !== recurringJournalDTO.frequency ||
            Number(oldRecurringJournal.repeatInterval) !==
                Number(recurringJournalDTO.repeatInterval || 1);
        const previousStatus = oldRecurringJournal.status;
        let status = previousStatus;
        let nextJournalDate = oldRecurringJournal.nextJournalDate;
        if (previousStatus !== RecurringJournal_types_1.RecurringJournalStatus.Paused) {
            if (previousStatus === RecurringJournal_types_1.RecurringJournalStatus.Completed ||
                scheduleChanged ||
                !nextJournalDate ||
                nextJournalDate < today) {
                nextJournalDate = (0, recurrence_1.getFirstOccurrenceOnOrAfter)(recurringJournalDTO.startDate, today, recurringJournalDTO.frequency, recurringJournalDTO.repeatInterval || 1, recurringJournalDTO.endDate);
            }
            if (!nextJournalDate) {
                status = RecurringJournal_types_1.RecurringJournalStatus.Completed;
            }
            else {
                status = RecurringJournal_types_1.RecurringJournalStatus.Active;
            }
        }
        const recurringJournalObj = await this.transformerDTO.transformDTOToModel(recurringJournalDTO, nextJournalDate, status);
        recurringJournalObj.userId = oldRecurringJournal.userId;
        recurringJournalObj.branchId =
            recurringJournalDTO.branchId ?? oldRecurringJournal.branchId;
        recurringJournalObj.occurrencesCount = oldRecurringJournal.occurrencesCount;
        recurringJournalObj.lastJournalDate = oldRecurringJournal.lastJournalDate;
        recurringJournalObj.failureCount = 0;
        recurringJournalObj.lastError = null;
        if (status === RecurringJournal_types_1.RecurringJournalStatus.Active &&
            (0, recurrence_1.isScheduleExhausted)({
                endDate: recurringJournalDTO.endDate,
                maxOccurrences: recurringJournalDTO.maxOccurrences,
                occurrencesCount: recurringJournalObj.occurrencesCount,
                nextInvoiceDate: nextJournalDate,
            })) {
            status = RecurringJournal_types_1.RecurringJournalStatus.Completed;
            recurringJournalObj.status = status;
            recurringJournalObj.nextJournalDate = null;
        }
        return this.uow.withTransaction(async (trx) => {
            const { entries, ...recurringJournalFields } = recurringJournalObj;
            await this.recurringJournalModel()
                .query(trx)
                .patchAndFetchById(recurringJournalId, (0, lodash_1.omit)(recurringJournalFields, ['id']));
            await oldRecurringJournal.$relatedQuery('entries', trx).delete();
            if (entries.length) {
                await oldRecurringJournal
                    .$relatedQuery('entries', trx)
                    .insertGraph(entries);
            }
            return this.recurringJournalModel()
                .query(trx)
                .findById(recurringJournalId)
                .withGraphFetched('entries.account')
                .withGraphFetched('entries.contact')
                .withGraphFetched('entries.branch')
                .withGraphFetched('entries.trackingCategories')
                .throwIfNotFound();
        });
    }
};
exports.EditRecurringJournal = EditRecurringJournal;
exports.EditRecurringJournal = EditRecurringJournal = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(RecurringJournal_1.RecurringJournal.name)),
    __metadata("design:paramtypes", [RecurringJournalValidators_service_1.RecurringJournalValidators,
        RecurringJournalDTOTransformer_service_1.RecurringJournalDTOTransformer,
        TenancyContext_service_1.TenancyContext,
        UnitOfWork_service_1.UnitOfWork, Function])
], EditRecurringJournal);
//# sourceMappingURL=EditRecurringJournal.service.js.map