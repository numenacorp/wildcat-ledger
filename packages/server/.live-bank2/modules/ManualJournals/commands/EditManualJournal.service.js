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
exports.EditManualJournal = void 0;
const lodash_1 = require("lodash");
const moment = require("moment");
const A = require("fp-ts/Array");
const F = require("fp-ts/function");
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const CommandManualJournalValidators_service_1 = require("./CommandManualJournalValidators.service");
const events_1 = require("../../../common/events/events");
const ManualJournal_1 = require("../models/ManualJournal");
const CommandTrackingCategoryValidator_service_1 = require("../../TrackingCategories/commands/CommandTrackingCategoryValidator.service");
const utils_1 = require("../../TrackingCategories/utils");
const transformManualJournalEntry_1 = require("./transformManualJournalEntry");
let EditManualJournal = class EditManualJournal {
    constructor(eventPublisher, uow, validator, trackingCategoriesValidator, manualJournalModel) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.validator = validator;
        this.trackingCategoriesValidator = trackingCategoriesValidator;
        this.manualJournalModel = manualJournalModel;
        this.authorize = async (manualJournalId, manualJournalDTO, previousAssignments, previousCategoryIds) => {
            this.validator.valdiateCreditDebitTotalEquals(manualJournalDTO);
            await this.validator.validateContactsExistance(manualJournalDTO);
            await this.validator.validateAccountsExistance(manualJournalDTO);
            if (manualJournalDTO.journalNumber) {
                await this.validator.validateManualJournalNoUnique(manualJournalDTO.journalNumber, manualJournalId);
            }
            await this.validator.dynamicValidateAccountsWithContactType(manualJournalDTO.entries);
            await this.trackingCategoriesValidator.validateEntries(manualJournalDTO.entries, { allowInactive: true, previousAssignments, previousCategoryIds });
        };
        this.transformEditDTOToModel = (manualJournalDTO, oldManualJournal) => {
            const amount = (0, lodash_1.sumBy)(manualJournalDTO.entries, 'credit') || 0;
            const date = moment(manualJournalDTO.date).toDate();
            const entries = F.pipe(manualJournalDTO.entries, A.map(transformManualJournalEntry_1.transformManualJournalEntry));
            return {
                id: oldManualJournal.id,
                ...(0, lodash_1.omit)(manualJournalDTO, ['publish', 'attachments']),
                ...(manualJournalDTO.publish && !oldManualJournal.publishedAt
                    ? { publishedAt: moment().toMySqlDateTime() }
                    : {}),
                amount,
                date,
                entries,
            };
        };
    }
    async editJournalEntries(manualJournalId, manualJournalDTO, trx) {
        const oldManualJournal = await this.manualJournalModel()
            .query()
            .findById(manualJournalId)
            .withGraphFetched('entries.trackingCategories')
            .throwIfNotFound();
        const previousAssignments = (oldManualJournal.entries ?? []).flatMap((entry) => (entry.trackingCategories ?? []).map((assignment) => `${assignment.categoryId}:${assignment.optionId}`));
        const previousCategoryIds = (0, utils_1.getAssignedTrackingCategoryIds)(oldManualJournal.entries ?? []);
        await this.authorize(manualJournalId, manualJournalDTO, previousAssignments, previousCategoryIds);
        const manualJournalObj = this.transformEditDTOToModel(manualJournalDTO, oldManualJournal);
        return this.uow.withTransaction(async (trx) => {
            await this.eventPublisher.emitAsync(events_1.events.manualJournals.onEditing, {
                manualJournalDTO,
                oldManualJournal,
                trx,
            });
            await this.manualJournalModel()
                .query(trx)
                .upsertGraph({
                ...manualJournalObj,
            });
            const manualJournal = await this.manualJournalModel()
                .query(trx)
                .findById(manualJournalId)
                .withGraphFetched('entries');
            await this.eventPublisher.emitAsync(events_1.events.manualJournals.onEdited, {
                manualJournal,
                oldManualJournal,
                manualJournalDTO,
                trx,
            });
            return { manualJournal, oldManualJournal };
        }, trx);
    }
};
exports.EditManualJournal = EditManualJournal;
exports.EditManualJournal = EditManualJournal = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(ManualJournal_1.ManualJournal.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        CommandManualJournalValidators_service_1.CommandManualJournalValidators,
        CommandTrackingCategoryValidator_service_1.CommandTrackingCategoryValidator, Function])
], EditManualJournal);
//# sourceMappingURL=EditManualJournal.service.js.map