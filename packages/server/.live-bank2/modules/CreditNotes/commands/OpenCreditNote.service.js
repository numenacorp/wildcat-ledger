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
exports.OpenCreditNoteService = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const CreditNote_1 = require("../models/CreditNote");
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
let OpenCreditNoteService = class OpenCreditNoteService {
    constructor(eventPublisher, uow, creditNoteModel) {
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.creditNoteModel = creditNoteModel;
        this.openCreditNote = async (creditNoteId) => {
            return this.uow.withTransaction(async (trx) => {
                const oldCreditNote = await this.validate(creditNoteId, trx);
                this.eventPublisher.emitAsync(events_1.events.creditNote.onOpen, {
                    creditNoteId,
                    oldCreditNote,
                });
                const eventPayload = {
                    oldCreditNote,
                    trx,
                };
                await this.eventPublisher.emitAsync(events_1.events.creditNote.onOpening, eventPayload);
                const creditNote = await this.creditNoteModel()
                    .query(trx)
                    .updateAndFetchById(creditNoteId, {
                    openedAt: new Date(),
                })
                    .withGraphFetched('entries');
                await this.eventPublisher.emitAsync(events_1.events.creditNote.onOpened, {
                    ...eventPayload,
                    creditNote,
                });
                return creditNote;
            });
        };
        this.validate = async (creditNoteId, trx) => {
            const oldCreditNote = await this.creditNoteModel()
                .query(trx)
                .findById(creditNoteId)
                .forUpdate()
                .throwIfNotFound();
            this.throwErrorIfAlreadyOpen(oldCreditNote);
            return oldCreditNote;
        };
        this.throwErrorIfAlreadyOpen = (creditNote) => {
            if (creditNote.openedAt) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.CREDIT_NOTE_ALREADY_OPENED);
            }
        };
    }
};
exports.OpenCreditNoteService = OpenCreditNoteService;
exports.OpenCreditNoteService = OpenCreditNoteService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(CreditNote_1.CreditNote.name)),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function])
], OpenCreditNoteService);
//# sourceMappingURL=OpenCreditNote.service.js.map