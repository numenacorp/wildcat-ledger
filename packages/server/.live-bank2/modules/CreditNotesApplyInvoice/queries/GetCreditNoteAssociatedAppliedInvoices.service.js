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
exports.GetCreditNoteAssociatedAppliedInvoices = void 0;
const common_1 = require("@nestjs/common");
const CreditNoteAppliedInvoiceTransformer_1 = require("./CreditNoteAppliedInvoiceTransformer");
const CreditNote_1 = require("../../CreditNotes/models/CreditNote");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const CreditNoteAppliedInvoice_1 = require("../models/CreditNoteAppliedInvoice");
let GetCreditNoteAssociatedAppliedInvoices = class GetCreditNoteAssociatedAppliedInvoices {
    constructor(transformer, creditNoteAppliedInvoiceModel, creditNoteModel) {
        this.transformer = transformer;
        this.creditNoteAppliedInvoiceModel = creditNoteAppliedInvoiceModel;
        this.creditNoteModel = creditNoteModel;
    }
    async getCreditAssociatedAppliedInvoices(creditNoteId) {
        const _creditNote = await this.creditNoteModel()
            .query()
            .findById(creditNoteId)
            .throwIfNotFound();
        const appliedToInvoices = await this.creditNoteAppliedInvoiceModel()
            .query()
            .where('credit_note_id', creditNoteId)
            .withGraphFetched('saleInvoice')
            .withGraphFetched('creditNote');
        return this.transformer.transform(appliedToInvoices, new CreditNoteAppliedInvoiceTransformer_1.CreditNoteAppliedInvoiceTransformer());
    }
};
exports.GetCreditNoteAssociatedAppliedInvoices = GetCreditNoteAssociatedAppliedInvoices;
exports.GetCreditNoteAssociatedAppliedInvoices = GetCreditNoteAssociatedAppliedInvoices = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, common_1.Inject)(CreditNoteAppliedInvoice_1.CreditNoteAppliedInvoice.name)),
    __param(2, (0, common_1.Inject)(CreditNote_1.CreditNote.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable, Function, Function])
], GetCreditNoteAssociatedAppliedInvoices);
//# sourceMappingURL=GetCreditNoteAssociatedAppliedInvoices.service.js.map