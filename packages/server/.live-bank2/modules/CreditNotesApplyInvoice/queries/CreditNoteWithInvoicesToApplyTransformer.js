"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreditNoteWithInvoicesToApplyTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class CreditNoteWithInvoicesToApplyTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedInvoiceDate',
                'formattedDueDate',
                'formattedAmount',
                'formattedDueAmount',
                'formattedPaymentAmount',
            ];
        };
        this.formattedInvoiceDate = (invoice) => {
            return this.formatDate(invoice.invoiceDate);
        };
        this.formattedDueDate = (invoice) => {
            return this.formatDate(invoice.dueDate);
        };
        this.formattedAmount = (invoice) => {
            return this.formatNumber(invoice.balance, {
                currencyCode: invoice.currencyCode,
            });
        };
        this.formattedDueAmount = (invoice) => {
            return this.formatNumber(invoice.dueAmount, {
                currencyCode: invoice.currencyCode,
            });
        };
        this.formattedPaymentAmount = (invoice) => {
            return this.formatNumber(invoice.paymentAmount, {
                currencyCode: invoice.currencyCode,
            });
        };
    }
}
exports.CreditNoteWithInvoicesToApplyTransformer = CreditNoteWithInvoicesToApplyTransformer;
//# sourceMappingURL=CreditNoteWithInvoicesToApplyTransformer.js.map