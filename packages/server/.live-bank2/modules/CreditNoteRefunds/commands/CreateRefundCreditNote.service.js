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
exports.CreateRefundCreditNoteService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const Account_model_1 = require("../../Accounts/models/Account.model");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const RefundCreditNote_1 = require("../models/RefundCreditNote");
const CommandCreditNoteDTOTransform_service_1 = require("../../CreditNotes/commands/CommandCreditNoteDTOTransform.service");
const CreditNote_1 = require("../../CreditNotes/models/CreditNote");
const events_1 = require("../../../common/events/events");
let CreateRefundCreditNoteService = class CreateRefundCreditNoteService {
    constructor(uow, eventPublisher, commandCreditNoteDTOTransform, refundCreditNoteModel, accountModel, creditNoteModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.commandCreditNoteDTOTransform = commandCreditNoteDTOTransform;
        this.refundCreditNoteModel = refundCreditNoteModel;
        this.accountModel = accountModel;
        this.creditNoteModel = creditNoteModel;
        this.transformDTOToModel = (creditNote, creditNoteDTO) => {
            return {
                creditNoteId: creditNote.id,
                currencyCode: creditNote.currencyCode,
                ...creditNoteDTO,
                exchangeRate: creditNoteDTO.exchangeRate || 1,
            };
        };
    }
    async createCreditNoteRefund(creditNoteId, newCreditNoteDTO) {
        return this.uow.withTransaction(async (trx) => {
            const { creditNote } = await this.validate(creditNoteId, newCreditNoteDTO, trx);
            await this.eventPublisher.emitAsync(events_1.events.creditNote.onRefundCreating, {
                trx,
                creditNote,
                newCreditNoteDTO,
            });
            const refundCreditNote = await this.refundCreditNoteModel()
                .query(trx)
                .insertAndFetch({
                ...this.transformDTOToModel(creditNote, newCreditNoteDTO),
            });
            await this.eventPublisher.emitAsync(events_1.events.creditNote.onRefundCreated, {
                trx,
                refundCreditNote,
                creditNote,
            });
            return refundCreditNote;
        });
    }
    async validate(creditNoteId, newCreditNoteDTO, trx) {
        const _fromAccount = await this.accountModel()
            .query(trx)
            .findById(newCreditNoteDTO.fromAccountId)
            .throwIfNotFound();
        const creditNote = await this.creditNoteModel()
            .query(trx)
            .findById(creditNoteId)
            .forUpdate()
            .throwIfNotFound();
        this.commandCreditNoteDTOTransform.validateCreditRemainingAmount(creditNote, newCreditNoteDTO.amount);
        return { creditNote };
    }
};
exports.CreateRefundCreditNoteService = CreateRefundCreditNoteService;
exports.CreateRefundCreditNoteService = CreateRefundCreditNoteService = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(RefundCreditNote_1.RefundCreditNote.name)),
    __param(4, (0, common_1.Inject)(Account_model_1.Account.name)),
    __param(5, (0, common_1.Inject)(CreditNote_1.CreditNote.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        CommandCreditNoteDTOTransform_service_1.CommandCreditNoteDTOTransform, Function, Function, Function])
], CreateRefundCreditNoteService);
//# sourceMappingURL=CreateRefundCreditNote.service.js.map