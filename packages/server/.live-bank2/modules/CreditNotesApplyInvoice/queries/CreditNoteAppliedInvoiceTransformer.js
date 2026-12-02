"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditNoteAppliedInvoiceTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class CreditNoteAppliedInvoiceTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formttedAmount',
                'creditNoteNumber',
                'creditNoteDate',
                'invoiceNumber',
                'invoiceReferenceNo',
                'formattedCreditNoteDate',
            ];
        };
        this.excludeAttributes = () => {
            return ['saleInvoice', 'creditNote'];
        };
        this.formttedAmount = (item) => {
            return this.formatNumber(item.amount, {
                currencyCode: item.creditNote.currencyCode,
            });
        };
        this.creditNoteNumber = (item) => {
            return item.creditNote.creditNoteNumber;
        };
        this.creditNoteDate = (item) => {
            return item.creditNote.creditNoteDate;
        };
        this.invoiceNumber = (item) => {
            return item.saleInvoice.invoiceNo;
        };
        this.invoiceReferenceNo = (item) => {
            return item.saleInvoice.referenceNo;
        };
        this.formattedCreditNoteDate = (item) => {
            return this.formatDate(item.creditNote.creditNoteDate);
        };
    }
}
exports.CreditNoteAppliedInvoiceTransformer = CreditNoteAppliedInvoiceTransformer;
//# sourceMappingURL=CreditNoteAppliedInvoiceTransformer.js.map