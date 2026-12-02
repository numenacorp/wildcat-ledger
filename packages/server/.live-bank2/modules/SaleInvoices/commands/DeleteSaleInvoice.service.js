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
exports.DeleteSaleInvoice = void 0;
const common_1 = require("@nestjs/common");
const ItemEntry_1 = require("../../TransactionItemEntry/models/ItemEntry");
const SaleInvoice_1 = require("../models/SaleInvoice");
const UnlinkConvertedSaleEstimate_service_1 = require("../../SaleEstimates/commands/UnlinkConvertedSaleEstimate.service");
const event_emitter_1 = require("@nestjs/event-emitter");
const UnitOfWork_service_1 = require("../../Tenancy/TenancyDB/UnitOfWork.service");
const ServiceError_1 = require("../../Items/ServiceError");
const constants_1 = require("../constants");
const events_1 = require("../../../common/events/events");
const PaymentReceivedEntry_1 = require("../../PaymentReceived/models/PaymentReceivedEntry");
const CreditNoteAppliedInvoice_1 = require("../../CreditNotesApplyInvoice/models/CreditNoteAppliedInvoice");
let DeleteSaleInvoice = class DeleteSaleInvoice {
    constructor(unlockEstimateFromInvoice, eventPublisher, uow, paymentReceivedEntryModel, creditNoteAppliedInvoiceModel, saleInvoiceModel, itemEntryModel) {
        this.unlockEstimateFromInvoice = unlockEstimateFromInvoice;
        this.eventPublisher = eventPublisher;
        this.uow = uow;
        this.paymentReceivedEntryModel = paymentReceivedEntryModel;
        this.creditNoteAppliedInvoiceModel = creditNoteAppliedInvoiceModel;
        this.saleInvoiceModel = saleInvoiceModel;
        this.itemEntryModel = itemEntryModel;
        this.validateInvoiceHasNoAppliedToCredit = async (invoiceId, trx) => {
            const appliedTransactions = await this.creditNoteAppliedInvoiceModel()
                .query(trx)
                .where('invoiceId', invoiceId);
            if (appliedTransactions.length > 0) {
                throw new ServiceError_1.ServiceError(constants_1.ERRORS.SALE_INVOICE_HAS_APPLIED_TO_CREDIT_NOTES);
            }
        };
    }
    async validate(saleInvoiceId, trx) {
        const oldSaleInvoice = await this.saleInvoiceModel()
            .query(trx)
            .findById(saleInvoiceId)
            .forUpdate()
            .withGraphFetched('entries')
            .withGraphFetched('paymentMethods')
            .throwIfNotFound();
        await this.validateInvoiceHasNoPaymentEntries(saleInvoiceId, trx);
        await this.validateInvoiceHasNoAppliedToCredit(saleInvoiceId, trx);
        return oldSaleInvoice;
    }
    async validateInvoiceHasNoPaymentEntries(saleInvoiceId, trx) {
        const entries = await this.paymentReceivedEntryModel()
            .query(trx)
            .where('invoice_id', saleInvoiceId);
        if (entries.length > 0) {
            throw new ServiceError_1.ServiceError(constants_1.ERRORS.INVOICE_HAS_ASSOCIATED_PAYMENT_ENTRIES);
        }
        return entries;
    }
    async deleteSaleInvoice(saleInvoiceId, trx) {
        return this.uow.withTransaction(async (trx) => {
            const oldSaleInvoice = await this.validate(saleInvoiceId, trx);
            await this.eventPublisher.emitAsync(events_1.events.saleInvoice.onDelete, {
                oldSaleInvoice,
                saleInvoiceId,
            });
            await this.eventPublisher.emitAsync(events_1.events.saleInvoice.onDeleting, {
                oldSaleInvoice,
                saleInvoiceId,
                trx,
            });
            await this.unlockEstimateFromInvoice.unlinkConvertedEstimateFromInvoice(saleInvoiceId, trx);
            await this.itemEntryModel()
                .query(trx)
                .where('reference_id', saleInvoiceId)
                .where('reference_type', 'SaleInvoice')
                .delete();
            await this.saleInvoiceModel().query(trx).findById(saleInvoiceId).delete();
            await this.eventPublisher.emitAsync(events_1.events.saleInvoice.onDeleted, {
                oldSaleInvoice,
                saleInvoiceId,
                trx,
            });
        }, trx);
    }
};
exports.DeleteSaleInvoice = DeleteSaleInvoice;
exports.DeleteSaleInvoice = DeleteSaleInvoice = __decorate([
    (0, common_1.Injectable)(),
    __param(3, (0, common_1.Inject)(PaymentReceivedEntry_1.PaymentReceivedEntry.name)),
    __param(4, (0, common_1.Inject)(CreditNoteAppliedInvoice_1.CreditNoteAppliedInvoice.name)),
    __param(5, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __param(6, (0, common_1.Inject)(ItemEntry_1.ItemEntry.name)),
    __metadata("design:paramtypes", [UnlinkConvertedSaleEstimate_service_1.UnlinkConvertedSaleEstimate,
        event_emitter_1.EventEmitter2,
        UnitOfWork_service_1.UnitOfWork, Function, Function, Function, Function])
], DeleteSaleInvoice);
//# sourceMappingURL=DeleteSaleInvoice.service.js.map