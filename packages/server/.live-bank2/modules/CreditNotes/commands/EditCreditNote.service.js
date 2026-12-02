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
exports.EditCreditNoteService = void 0;
const common_1 = require("@nestjs/common");
const CreditNote_1 = require("../models/CreditNote");
const Contact_1 = require("../../Contacts/models/Contact");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
const CommandCreditNoteDTOTransform_service_1 = require("./CommandCreditNoteDTOTransform.service");
let EditCreditNoteService = class EditCreditNoteService {
    constructor(creditNoteModel, contactModel, commandCreditNoteDTOTransform, itemsEntriesService, eventPublisher, uow) {
        this.creditNoteModel = creditNoteModel;
        this.contactModel = contactModel;
        this.commandCreditNoteDTOTransform = commandCreditNoteDTOTransform;
        this.itemsEntriesService = itemsEntriesService;
        this.eventPublisher = eventPublisher;
        this.uow = uow;
    }
    async editCreditNote(creditNoteId, creditNoteEditDTO) {
        return this.uow.withTransaction(async (trx) => {
            const { oldCreditNote, creditNoteModel } = await this.validate(creditNoteId, creditNoteEditDTO, trx);
            await this.eventPublisher.emitAsync(events_1.events.creditNote.onEditing, {
                creditNoteEditDTO,
                oldCreditNote,
                trx,
            });
            const creditNote = await this.creditNoteModel()
                .query(trx)
                .upsertGraph({
                id: creditNoteId,
                ...creditNoteModel,
            });
            await this.eventPublisher.emitAsync(events_1.events.creditNote.onEdited, {
                trx,
                oldCreditNote,
                creditNoteId,
                creditNote,
                creditNoteEditDTO,
            });
            return creditNote;
        });
    }
    async validate(creditNoteId, creditNoteEditDTO, trx) {
        const oldCreditNote = await this.creditNoteModel()
            .query(trx)
            .findById(creditNoteId)
            .forUpdate()
            .throwIfNotFound();
        const customer = await this.contactModel()
            .query(trx)
            .findById(creditNoteEditDTO.customerId)
            .throwIfNotFound();
        await this.itemsEntriesService.validateItemsIdsExistance(creditNoteEditDTO.entries);
        await this.itemsEntriesService.validateNonSellableEntriesItems(creditNoteEditDTO.entries);
        await this.itemsEntriesService.validateEntriesIdsExistance(creditNoteId, 'CreditNote', creditNoteEditDTO.entries);
        const creditNoteModel = await this.commandCreditNoteDTOTransform.transformCreateEditDTOToModel(creditNoteEditDTO, customer.currencyCode, oldCreditNote);
        this.commandCreditNoteDTOTransform.validateCreditAmountNotBelowUsed(oldCreditNote, creditNoteModel.amount);
        return { oldCreditNote, creditNoteModel };
    }
};
exports.EditCreditNoteService = EditCreditNoteService;
exports.EditCreditNoteService = EditCreditNoteService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(CreditNote_1.CreditNote.name)),
    __param(1, (0, common_1.Inject)(Contact_1.Contact.name)),
    __metadata("design:paramtypes", [Function, Function, CommandCreditNoteDTOTransform_service_1.CommandCreditNoteDTOTransform,
        ItemsEntries_service_1.ItemsEntriesService,
        event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork])
], EditCreditNoteService);
//# sourceMappingURL=EditCreditNote.service.js.map