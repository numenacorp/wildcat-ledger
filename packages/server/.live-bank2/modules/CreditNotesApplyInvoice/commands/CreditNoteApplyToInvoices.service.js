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
exports.CreditNoteApplyToInvoices = void 0;
const common_1 = require("@nestjs/common");
const lodash_1 = require("lodash");
const constants_1 = require("../../CreditNotes/constants");
const PaymentReceivedValidators_service_1 = require("../../PaymentReceived/commands/PaymentReceivedValidators.service");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const events_1 = require("../../../common/events/events");
const ServiceError_1 = require("../../Items/ServiceError");
const CreditNote_1 = require("../../CreditNotes/models/CreditNote");
const CreditNoteAppliedInvoice_1 = require("../models/CreditNoteAppliedInvoice");
const CommandCreditNoteDTOTransform_service_1 = require("../../CreditNotes/commands/CommandCreditNoteDTOTransform.service");
let CreditNoteApplyToInvoices = class CreditNoteApplyToInvoices {
    constructor(paymentReceiveValidators, uow, eventPublisher, creditNoteDTOTransform, creditNoteAppliedInvoiceModel, creditNoteModel) {
        this.paymentReceiveValidators = paymentReceiveValidators;
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.creditNoteDTOTransform = creditNoteDTOTransform;
        this.creditNoteAppliedInvoiceModel = creditNoteAppliedInvoiceModel;
        this.creditNoteModel = creditNoteModel;
        this.transformApplyDTOToModel = (applyDTO, creditNote) => {
            const entries = applyDTO.entries.map((entry) => ({
                invoiceId: entry.invoiceId,
                amount: entry.amount,
                creditNoteId: creditNote.id,
            }));
            return {
                amount: (0, lodash_1.sumBy)(entries, 'amount'),
                entries,
            };
        };
        this.validateInvoicesRemainingAmount = (invoices, entries) => {
            const invoiceMap = new Map(invoices.map((inv) => [inv.id, inv]));
            const invalidEntries = entries.filter((entry) => {
                const invoice = invoiceMap.get(entry.invoiceId);
                return invoice != null && invoice.dueAmount < entry.amount;
            });
            if (invalidEntries.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVOICES_HAS_NO_REMAINING_AMOUNT);
            }
        };
    }
    async applyCreditNoteToInvoices(creditNoteId, applyCreditToInvoicesDTO) {
        return this.uow.withTransaction(async (trx) => {
            const { creditNote, creditNoteAppliedModel } = await this.validate(creditNoteId, applyCreditToInvoicesDTO, trx);
            const creditNoteAppliedInvoices = await this.creditNoteAppliedInvoiceModel()
                .query(trx)
                .insertGraph(creditNoteAppliedModel.entries);
            await this.eventPublisher.emitAsync(events_1.events.creditNote.onApplyToInvoicesCreated, {
                creditNote,
                creditNoteAppliedInvoices,
                trx,
            });
            return creditNoteAppliedInvoices;
        });
    }
    async validate(creditNoteId, applyCreditToInvoicesDTO, trx) {
        const creditNote = await this.creditNoteModel()
            .query(trx)
            .findById(creditNoteId)
            .forUpdate()
            .throwIfNotFound();
        const appliedInvoicesEntries = await this.paymentReceiveValidators.validateInvoicesIDsExistance(creditNote.customerId, applyCreditToInvoicesDTO.entries, trx);
        const creditNoteAppliedModel = this.transformApplyDTOToModel(applyCreditToInvoicesDTO, creditNote);
        this.validateInvoicesRemainingAmount(appliedInvoicesEntries, creditNoteAppliedModel.entries);
        this.creditNoteDTOTransform.validateCreditRemainingAmount(creditNote, creditNoteAppliedModel.amount);
        return { creditNote, creditNoteAppliedModel };
    }
};
exports.CreditNoteApplyToInvoices = CreditNoteApplyToInvoices;
exports.CreditNoteApplyToInvoices = CreditNoteApplyToInvoices = __decorate([
    (0, common_1.Injectable)(),
    __param(4, (0, common_1.Inject)(CreditNoteAppliedInvoice_1.CreditNoteAppliedInvoice.name)),
    __param(5, (0, common_1.Inject)(CreditNote_1.CreditNote.name)),
    __metadata("design:paramtypes", [PaymentReceivedValidators_service_1.PaymentReceivedValidators,
        UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2,
        CommandCreditNoteDTOTransform_service_1.CommandCreditNoteDTOTransform, Function, Function])
], CreditNoteApplyToInvoices);
//# sourceMappingURL=CreditNoteApplyToInvoices.service.js.map