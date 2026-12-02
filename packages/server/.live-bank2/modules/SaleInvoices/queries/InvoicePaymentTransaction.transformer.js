"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoicePaymentTransactionTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class InvoicePaymentTransactionTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['formattedPaymentAmount', 'formattedPaymentDate'];
        };
        this.formattedPaymentAmount = (entry) => {
            return this.formatNumber(entry.paymentAmount, {
                currencyCode: entry.payment.currencyCode,
            });
        };
        this.formattedPaymentDate = (entry) => {
            return this.formatDate(entry.payment.paymentDate);
        };
        this.transform = (entry) => {
            return {
                invoiceId: entry.invoiceId,
                paymentReceiveId: entry.paymentReceiveId,
                paymentDate: entry.payment.paymentDate,
                formattedPaymentDate: entry.formattedPaymentDate,
                paymentAmount: entry.paymentAmount,
                formattedPaymentAmount: entry.formattedPaymentAmount,
                currencyCode: entry.payment.currencyCode,
                paymentNumber: entry.payment.paymentReceiveNo,
                paymentReferenceNo: entry.payment.referenceNo,
                invoiceNumber: entry.invoice.invoiceNo,
                invoiceReferenceNo: entry.invoice.referenceNo,
                depositAccountId: entry.payment.depositAccountId,
                depositAccountName: entry.payment.depositAccount.name,
                depositAccountSlug: entry.payment.depositAccount.slug,
            };
        };
    }
}
exports.InvoicePaymentTransactionTransformer = InvoicePaymentTransactionTransformer;
//# sourceMappingURL=InvoicePaymentTransaction.transformer.js.map