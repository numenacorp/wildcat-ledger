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
exports.CreateManualJournalService = void 0;
const lodash_1 = require("lodash");
const moment = require("moment");
const A = require("fp-ts/Array");
const F = require("fp-ts/function");
const common_1 = require("@nestjs/common");
const composeAsync = require("async/compose");
const event_emitter_1 = require("@nestjs/event-emitter");
const CommandManualJournalValidators_service_1 = require("./CommandManualJournalValidators.service");
const AutoIncrementManualJournal_service_1 = require("./AutoIncrementManualJournal.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
const ManualJournal_1 = require("../models/ManualJournal");
const associate_item_entries_index_1 = require("../../../utils/associate-item-entries-index");
const TenancyContext_service_1 = require("../../Tenancy/TenancyContext.service");
const ManualJournalDTOTransformer_service_1 = require("../../Branches/integrations/ManualJournals/ManualJournalDTOTransformer.service");
const CommandTrackingCategoryValidator_service_1 = require("../../TrackingCategories/commands/CommandTrackingCategoryValidator.service");
const transformManualJournalEntry_1 = require("./transformManualJournalEntry");
let CreateManualJournalService = class CreateManualJournalService {
    constructor(tenancyContext, eventPublisher, uow, validator, autoIncrement, branchesDTOTransformer, trackingCategoriesValidator, manualJournalModel) {
        this.tenancyContext = tenancyContext;
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.validator = validator;
        this.autoIncrement = autoIncrement;
        this.branchesDTOTransformer = branchesDTOTransformer;
        this.trackingCategoriesValidator = trackingCategoriesValidator;
        this.manualJournalModel = manualJournalModel;
        this.authorize = async (manualJournalDTO) => {
            const tenant = await this.tenancyContext.getTenant(true);
            this.validator.valdiateCreditDebitTotalEquals(manualJournalDTO);
            await this.validator.validateContactsExistance(manualJournalDTO);
            await this.validator.validateAccountsExistance(manualJournalDTO);
            this.validator.validateJournalNoRequireWhenAutoNotEnabled(manualJournalDTO.journalNumber);
            if (manualJournalDTO.journalNumber) {
                await this.validator.validateManualJournalNoUnique(manualJournalDTO.journalNumber);
            }
            await this.validator.dynamicValidateAccountsWithContactType(manualJournalDTO.entries);
            await this.validator.validateJournalCurrencyWithAccountsCurrency(manualJournalDTO, tenant.metadata.baseCurrency);
            await this.trackingCategoriesValidator.validateEntries(manualJournalDTO.entries);
        };
        this.makeJournalEntries = async (manualJournalDTO, trx) => {
            await this.authorize(manualJournalDTO);
            const manualJournalObj = await this.transformNewDTOToModel(manualJournalDTO);
            return this.uow.withTransaction(async (trx) => {
                await this.eventPublisher.emitAsync(events_1.events.manualJournals.onCreating, {
                    manualJournalDTO,
                    trx,
                });
                const manualJournal = await this.manualJournalModel()
                    .query(trx)
                    .upsertGraph({
                    ...manualJournalObj,
                });
                await this.eventPublisher.emitAsync(events_1.events.manualJournals.onCreated, {
                    manualJournal,
                    manualJournalDTO,
                    trx,
                });
                return manualJournal;
            }, trx);
        };
    }
    async transformNewDTOToModel(manualJournalDTO) {
        const amount = (0, lodash_1.sumBy)(manualJournalDTO.entries, 'credit') || 0;
        const date = moment(manualJournalDTO.date).format('YYYY-MM-DD');
        const autoNextNumber = this.autoIncrement.getNextJournalNumber();
        const journalNumber = manualJournalDTO.journalNumber || autoNextNumber;
        const tenant = await this.tenancyContext.getTenant(true);
        const authorizedUser = await this.tenancyContext.getSystemUser();
        const entries = F.pipe(manualJournalDTO.entries, A.map(transformManualJournalEntry_1.transformManualJournalEntry), associate_item_entries_index_1.assocItemEntriesDefaultIndex);
        const initialDTO = {
            ...(0, lodash_1.omit)(manualJournalDTO, ['publish', 'attachments']),
            ...(manualJournalDTO.publish
                ? { publishedAt: moment().toMySqlDateTime() }
                : {}),
            amount,
            date,
            currencyCode: manualJournalDTO.currencyCode || tenant?.metadata?.baseCurrency,
            exchangeRate: manualJournalDTO.exchangeRate || 1,
            journalNumber,
            entries,
            userId: authorizedUser.id,
        };
        return composeAsync(this.branchesDTOTransformer.transformDTO)(initialDTO);
    }
};
exports.CreateManualJournalService = CreateManualJournalService;
exports.CreateManualJournalService = CreateManualJournalService = __decorate([
    (0, common_1.Injectable)(),
    __param(7, (0, common_1.Inject)(ManualJournal_1.ManualJournal.name)),
    __metadata("design:paramtypes", [TenancyContext_service_1.TenancyContext,
        event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork,
        CommandManualJournalValidators_service_1.CommandManualJournalValidators,
        AutoIncrementManualJournal_service_1.AutoIncrementManualJournal,
        ManualJournalDTOTransformer_service_1.ManualJournalBranchesDTOTransformer,
        CommandTrackingCategoryValidator_service_1.CommandTrackingCategoryValidator, Function])
], CreateManualJournalService);
//# sourceMappingURL=CreateManualJournal.service.js.map