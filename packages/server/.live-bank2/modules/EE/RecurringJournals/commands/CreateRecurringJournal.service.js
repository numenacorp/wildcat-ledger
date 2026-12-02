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
exports.CreateRecurringJournal = void 0;
const common_1 = require("@nestjs/common");
const TenancyContext_service_1 = require("../../../Tenancy/TenancyContext.service");
const UnitOfWork_service_1 = require("../../../Tenancy/TenancyDB/UnitOfWork.service");
const ServiceError_1 = require("../../../Items/ServiceError");
const RecurringJournal_1 = require("../models/RecurringJournal");
const RecurringJournalDTOTransformer_service_1 = require("./RecurringJournalDTOTransformer.service");
const RecurringJournalValidators_service_1 = require("./RecurringJournalValidators.service");
const RecurringJournal_types_1 = require("../RecurringJournal.types");
const recurrence_1 = require("../../../../utils/recurrence");
let CreateRecurringJournal = class CreateRecurringJournal {
    constructor(validators, transformerDTO, tenancyContext, uow, recurringJournalModel) {
        this.validators = validators;
        this.transformerDTO = transformerDTO;
        this.tenancyContext = tenancyContext;
        this.uow = uow;
        this.recurringJournalModel = recurringJournalModel;
    }
    async createRecurringJournal(recurringJournalDTO) {
        this.validators.validateProfileName(recurringJournalDTO.profileName);
        this.validators.validateDateRange(recurringJournalDTO.startDate, recurringJournalDTO.endDate);
        await this.validators.validateAutoIncrement();
        const tenantMetadata = await this.tenancyContext.getTenantMetadata();
        const today = (0, recurrence_1.getTodayDate)(tenantMetadata?.timezone);
        const nextJournalDate = (0, recurrence_1.getFirstOccurrenceOnOrAfter)(recurringJournalDTO.startDate, today, recurringJournalDTO.frequency, recurringJournalDTO.repeatInterval || 1, recurringJournalDTO.endDate);
        if (!nextJournalDate) {
            throw new ServiceError_1.ServiceError(RecurringJournal_types_1.ERRORS.RECURRING_JOURNAL_END_CONDITION_REACHED);
        }
        await this.validators.validateEntries(recurringJournalDTO, tenantMetadata?.baseCurrency);
        const recurringJournalObj = await this.transformerDTO.transformDTOToModel(recurringJournalDTO, nextJournalDate, RecurringJournal_types_1.RecurringJournalStatus.Active);
        return this.uow.withTransaction(async (trx) => {
            const recurringJournal = await this.recurringJournalModel()
                .query(trx)
                .insertGraph(recurringJournalObj);
            return this.recurringJournalModel()
                .query(trx)
                .findById(recurringJournal.id)
                .withGraphFetched('entries.account')
                .withGraphFetched('entries.contact')
                .withGraphFetched('entries.branch')
                .withGraphFetched('entries.trackingCategories')
                .throwIfNotFound();
        });
    }
};
exports.CreateRecurringJournal = CreateRecurringJournal;
exports.CreateRecurringJournal = CreateRecurringJournal = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(RecurringJournal_1.RecurringJournal.name)),
    __metadata("design:paramtypes", [RecurringJournalValidators_service_1.RecurringJournalValidators,
        RecurringJournalDTOTransformer_service_1.RecurringJournalDTOTransformer,
        TenancyContext_service_1.TenancyContext,
        UnitOfWork_service_1.UnitOfWork, Function])
], CreateRecurringJournal);
//# sourceMappingURL=CreateRecurringJournal.service.js.map