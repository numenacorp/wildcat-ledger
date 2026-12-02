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
exports.DeleteCreditNoteApplyToInvoices = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const CreditNoteAppliedInvoice_1 = require("../models/CreditNoteAppliedInvoice");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
const CreditNote_1 = require("../../CreditNotes/models/CreditNote");
const constants_1 = require("../../CreditNotes/constants");
let DeleteCreditNoteApplyToInvoices = class DeleteCreditNoteApplyToInvoices {
    constructor(uow, eventPublisher, creditNoteAppliedInvoiceModel, creditNoteModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.creditNoteAppliedInvoiceModel = creditNoteAppliedInvoiceModel;
        this.creditNoteModel = creditNoteModel;
        this.deleteApplyCreditNoteToInvoices = async (applyCreditToInvoicesId) => {
            const creditNoteAppliedToInvoice = await this.creditNoteAppliedInvoiceModel()
                .query()
                .findById(applyCreditToInvoicesId);
            if (!creditNoteAppliedToInvoice) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.CREDIT_NOTE_APPLY_TO_INVOICES_NOT_FOUND);
            }
            const creditNote = await this.creditNoteModel()
                .query()
                .findById(creditNoteAppliedToInvoice.creditNoteId)
                .throwIfNotFound();
            return this.uow.withTransaction(async (trx) => {
                await this.creditNoteAppliedInvoiceModel()
                    .query(trx)
                    .findById(applyCreditToInvoicesId)
                    .delete();
                await this.eventPublisher.emitAsync(events_1.events.creditNote.onApplyToInvoicesDeleted, {
                    creditNote,
                    creditNoteAppliedToInvoice,
                    trx,
                });
            });
        };
    }
};
exports.DeleteCreditNoteApplyToInvoices = DeleteCreditNoteApplyToInvoices;
exports.DeleteCreditNoteApplyToInvoices = DeleteCreditNoteApplyToInvoices = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(CreditNoteAppliedInvoice_1.CreditNoteAppliedInvoice.name)),
    __param(3, (0, common_1.Inject)(CreditNote_1.CreditNote.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function, Function])
], DeleteCreditNoteApplyToInvoices);
//# sourceMappingURL=DeleteCreditNoteApplyToInvoices.service.js.map