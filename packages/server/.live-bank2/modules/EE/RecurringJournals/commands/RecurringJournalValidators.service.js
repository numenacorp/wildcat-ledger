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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecurringJournalValidators = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
const ServiceError_1 = require("../../../Items/ServiceError");
const AutoIncrementOrders_service_1 = require("../../../AutoIncrementOrders/AutoIncrementOrders.service");
const CommandManualJournalValidators_service_1 = require("../../../ManualJournals/commands/CommandManualJournalValidators.service");
const CommandTrackingCategoryValidator_service_1 = require("../../../TrackingCategories/commands/CommandTrackingCategoryValidator.service");
const RecurringJournal_types_1 = require("../RecurringJournal.types");
const recurrence_1 = require("../../../../utils/recurrence");
let RecurringJournalValidators = class RecurringJournalValidators {
    constructor(autoIncrementOrders, manualJournalValidators, trackingCategoriesValidator) {
        this.autoIncrementOrders = autoIncrementOrders;
        this.manualJournalValidators = manualJournalValidators;
        this.trackingCategoriesValidator = trackingCategoriesValidator;
    }
    validateDateRange(startDate, endDate) {
        if (!startDate) {
            throw new ServiceError_1.ServiceError(RecurringJournal_types_1.ERRORS.RECURRING_JOURNAL_START_DATE_REQUIRED);
        }
        if (endDate && moment(endDate).isBefore(moment(startDate), 'day')) {
            throw new ServiceError_1.ServiceError(RecurringJournal_types_1.ERRORS.RECURRING_JOURNAL_END_DATE_INVALID);
        }
    }
    validateProfileName(profileName) {
        if (!profileName || !profileName.trim()) {
            throw new ServiceError_1.ServiceError(RecurringJournal_types_1.ERRORS.RECURRING_JOURNAL_PROFILE_NAME_REQUIRED);
        }
    }
    async validateAutoIncrement() {
        const isAutoIncrement = await this.autoIncrementOrders.autoIncrementEnabled('manual_journals');
        if (!isAutoIncrement) {
            throw new ServiceError_1.ServiceError(RecurringJournal_types_1.ERRORS.RECURRING_JOURNAL_AUTO_INCREMENT_REQUIRED, 'Recurring journals require auto-increment journal numbers. Enable auto-increment in the manual journal settings first.');
        }
    }
    async validateEntries(recurringJournalDTO, baseCurrency) {
        const validationDTO = {
            entries: recurringJournalDTO.entries,
            currencyCode: recurringJournalDTO.currencyCode,
        };
        this.manualJournalValidators.valdiateCreditDebitTotalEquals(validationDTO);
        await this.manualJournalValidators.validateContactsExistance(validationDTO);
        await this.manualJournalValidators.validateAccountsExistance(validationDTO);
        await this.manualJournalValidators.dynamicValidateAccountsWithContactType(recurringJournalDTO.entries);
        await this.manualJournalValidators.validateJournalCurrencyWithAccountsCurrency(validationDTO, baseCurrency);
        await this.trackingCategoriesValidator.validateEntries(recurringJournalDTO.entries);
    }
    validateCanPause(recurringJournal) {
        if (recurringJournal.status === RecurringJournal_types_1.RecurringJournalStatus.Completed) {
            throw new ServiceError_1.ServiceError(RecurringJournal_types_1.ERRORS.RECURRING_JOURNAL_ALREADY_COMPLETED);
        }
        if (recurringJournal.status === RecurringJournal_types_1.RecurringJournalStatus.Paused) {
            throw new ServiceError_1.ServiceError(RecurringJournal_types_1.ERRORS.RECURRING_JOURNAL_ALREADY_PAUSED);
        }
    }
    validateCanResume(recurringJournal) {
        if (recurringJournal.status === RecurringJournal_types_1.RecurringJournalStatus.Completed) {
            throw new ServiceError_1.ServiceError(RecurringJournal_types_1.ERRORS.RECURRING_JOURNAL_ALREADY_COMPLETED);
        }
        if (recurringJournal.status !== RecurringJournal_types_1.RecurringJournalStatus.Paused) {
            throw new ServiceError_1.ServiceError(RecurringJournal_types_1.ERRORS.RECURRING_JOURNAL_NOT_PAUSED);
        }
    }
    formatDate(date) {
        return moment(date).format(recurrence_1.RECURRENCE_DATE_FORMAT);
    }
};
exports.RecurringJournalValidators = RecurringJournalValidators;
exports.RecurringJournalValidators = RecurringJournalValidators = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [AutoIncrementOrders_service_1.AutoIncrementOrdersService,
        CommandManualJournalValidators_service_1.CommandManualJournalValidators,
        CommandTrackingCategoryValidator_service_1.CommandTrackingCategoryValidator])
], RecurringJournalValidators);
//# sourceMappingURL=RecurringJournalValidators.service.js.map