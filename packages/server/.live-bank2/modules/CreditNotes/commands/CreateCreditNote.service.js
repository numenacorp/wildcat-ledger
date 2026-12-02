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
exports.CreateCreditNoteService = void 0;
const common_1 = require("@nestjs/common");
const CreditNote_1 = require("../models/CreditNote");
const Contact_1 = require("../../Contacts/models/Contact");
const CommandCreditNoteDTOTransform_service_1 = require("./CommandCreditNoteDTOTransform.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const ItemsEntries_service_1 = require("../../Items/ItemsEntries.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
let CreateCreditNoteService = class CreateCreditNoteService {
    constructor(uow, itemsEntriesService, eventPublisher, commandCreditNoteDTOTransform, creditNoteModel, contactModel) {
        this.uow = uow;
        this.itemsEntriesService = itemsEntriesService;
        this.eventPublisher = eventPublisher;
        this.commandCreditNoteDTOTransform = commandCreditNoteDTOTransform;
        this.creditNoteModel = creditNoteModel;
        this.contactModel = contactModel;
        this.creditCreditNote = async (creditNoteDTO, trx) => {
            await this.eventPublisher.emitAsync(events_1.events.creditNote.onCreate, {
                creditNoteDTO,
            });
            const customer = await this.contactModel()
                .query()
                .modify('customer')
                .findById(creditNoteDTO.customerId)
                .throwIfNotFound();
            await this.itemsEntriesService.validateItemsIdsExistance(creditNoteDTO.entries);
            await this.itemsEntriesService.validateNonSellableEntriesItems(creditNoteDTO.entries);
            const creditNoteModel = await this.commandCreditNoteDTOTransform.transformCreateEditDTOToModel(creditNoteDTO, customer.currencyCode);
            return this.uow.withTransaction(async (trx) => {
                await this.eventPublisher.emitAsync(events_1.events.creditNote.onCreating, {
                    creditNoteDTO,
                    trx,
                });
                const creditNote = await this.creditNoteModel()
                    .query(trx)
                    .upsertGraph({
                    ...creditNoteModel,
                });
                await this.eventPublisher.emitAsync(events_1.events.creditNote.onCreated, {
                    creditNoteDTO,
                    creditNote,
                    creditNoteId: creditNote.id,
                    trx,
                });
                return creditNote;
            }, trx);
        };
    }
};
exports.CreateCreditNoteService = CreateCreditNoteService;
exports.CreateCreditNoteService = CreateCreditNoteService = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(CreditNote_1.CreditNote.name)),
    __param(5, (0, common_1.Inject)(Contact_1.Contact.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        ItemsEntries_service_1.ItemsEntriesService,
        event_emitter_1.EventEmitter2,
        CommandCreditNoteDTOTransform_service_1.CommandCreditNoteDTOTransform, Function, Function])
], CreateCreditNoteService);
//# sourceMappingURL=CreateCreditNote.service.js.map