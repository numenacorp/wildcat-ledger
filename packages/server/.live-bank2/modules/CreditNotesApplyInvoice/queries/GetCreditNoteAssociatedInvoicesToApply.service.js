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
exports.GetCreditNoteAssociatedInvoicesToApply = void 0;
const common_1 = require("@nestjs/common");
const TransformerInjectable_service_1 = require("../../Transformer/TransformerInjectable.service");
const SaleInvoice_1 = require("../../SaleInvoices/models/SaleInvoice");
const GetCreditNote_service_1 = require("../../CreditNotes/queries/GetCreditNote.service");
const CreditNoteWithInvoicesToApplyTransformer_1 = require("./CreditNoteWithInvoicesToApplyTransformer");
let GetCreditNoteAssociatedInvoicesToApply = class GetCreditNoteAssociatedInvoicesToApply {
    constructor(transformer, getCreditNote, saleInvoiceModel) {
        this.transformer = transformer;
        this.getCreditNote = getCreditNote;
        this.saleInvoiceModel = saleInvoiceModel;
    }
    async getCreditAssociatedInvoicesToApply(creditNoteId) {
        const creditNote = await this.getCreditNote.getCreditNote(creditNoteId);
        const saleInvoices = await this.saleInvoiceModel()
            .query()
            .where('customerId', creditNote.customerId)
            .modify('dueInvoices')
            .modify('published');
        return this.transformer.transform(saleInvoices, new CreditNoteWithInvoicesToApplyTransformer_1.CreditNoteWithInvoicesToApplyTransformer());
    }
};
exports.GetCreditNoteAssociatedInvoicesToApply = GetCreditNoteAssociatedInvoicesToApply;
exports.GetCreditNoteAssociatedInvoicesToApply = GetCreditNoteAssociatedInvoicesToApply = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)(SaleInvoice_1.SaleInvoice.name)),
    __metadata("design:paramtypes", [TransformerInjectable_service_1.TransformerInjectable,
        GetCreditNote_service_1.GetCreditNoteService, Function])
], GetCreditNoteAssociatedInvoicesToApply);
//# sourceMappingURL=GetCreditNoteAssociatedInvoicesToApply.service.js.map