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
exports.DeleteCreditNoteService = void 0;
const common_1 = require("@nestjs/common");
const constants_1 = require("../constants");
const CreditNote_1 = require("../models/CreditNote");
const CreditNoteAppliedInvoice_1 = require("../../CreditNotesApplyInvoice/models/CreditNoteAppliedInvoice");
const RefundCreditNote_1 = require("../../CreditNoteRefunds/models/RefundCreditNote");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const ItemEntry_1 = require("../../TransactionItemEntry/models/ItemEntry");
const ServiceError_1 = require("../../Items/ServiceError");
const events_1 = require("../../../common/events/events");
let DeleteCreditNoteService = class DeleteCreditNoteService {
    constructor(uow, eventPublisher, creditNoteModel, itemEntryModel, creditNoteAppliedInvoiceModel, refundCreditNoteModel) {
        this.uow = uow;
        this.eventPublisher = eventPublisher;
        this.creditNoteModel = creditNoteModel;
        this.itemEntryModel = itemEntryModel;
        this.creditNoteAppliedInvoiceModel = creditNoteAppliedInvoiceModel;
        this.refundCreditNoteModel = refundCreditNoteModel;
    }
    async deleteCreditNote(creditNoteId, trx) {
        return this.uow.withTransaction(async (trx) => {
            const oldCreditNote = await this.validate(creditNoteId, trx);
            await this.eventPublisher.emitAsync(events_1.events.creditNote.onDeleting, {
                trx,
                oldCreditNote,
            });
            await this.itemEntryModel()
                .query(trx)
                .where('reference_id', creditNoteId)
                .where('reference_type', 'CreditNote')
                .delete();
            await this.creditNoteModel().query(trx).findById(creditNoteId).delete();
            await this.eventPublisher.emitAsync(events_1.events.creditNote.onDeleted, {
                oldCreditNote,
                creditNoteId,
                trx,
            });
        }, trx);
    }
    async validate(creditNoteId, trx) {
        const oldCreditNote = await this.creditNoteModel()
            .query(trx)
            .findById(creditNoteId)
            .forUpdate()
            .throwIfNotFound();
        await this.validateCreditNoteHasNoRefundTransactions(creditNoteId, trx);
        await this.validateCreditNoteHasNoApplyInvoiceTransactions(creditNoteId, trx);
        return oldCreditNote;
    }
    async validateCreditNoteHasNoRefundTransactions(creditNoteId, trx) {
        const refundTransactions = await this.refundCreditNoteModel()
            .query(trx)
            .where('creditNoteId', creditNoteId);
        if (refundTransactions.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.CREDIT_NOTE_HAS_REFUNDS_TRANSACTIONS);
        }
    }
    async validateCreditNoteHasNoApplyInvoiceTransactions(creditNoteId, trx) {
        const appliedTransactions = await this.creditNoteAppliedInvoiceModel()
            .query(trx)
            .where('creditNoteId', creditNoteId);
        if (appliedTransactions.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.CREDIT_NOTE_HAS_APPLIED_INVOICES);
        }
    }
};
exports.DeleteCreditNoteService = DeleteCreditNoteService;
exports.DeleteCreditNoteService = DeleteCreditNoteService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(CreditNote_1.CreditNote.name)),
    __param(3, (0, common_1.Inject)(ItemEntry_1.ItemEntry.name)),
    __param(4, (0, common_1.Inject)(CreditNoteAppliedInvoice_1.CreditNoteAppliedInvoice.name)),
    __param(5, (0, common_1.Inject)(RefundCreditNote_1.RefundCreditNote.name)),
    __metadata("design:paramtypes", [UnitOfWork_service_1.UnitOfWork,
        event_emitter_1.EventEmitter2, Function, Function, Function, Function])
], DeleteCreditNoteService);
//# sourceMappingURL=DeleteCreditNote.service.js.map