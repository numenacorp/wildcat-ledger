"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ItemInvoicesTransactionsTransformer = void 0;
const Transformer_1 = require("../Transformer/Transformer");
class ItemInvoicesTransactionsTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedAmount',
                'formattedInvoiceDate',
                'formattedRate',
                'formattedQuantity',
            ];
        };
        this.formattedInvoiceDate = (entry) => {
            return this.formatDate(entry.invoice.invoiceDate);
        };
        this.formattedQuantity = (entry) => {
            return entry.quantity;
        };
        this.formattedRate = (entry) => {
            return this.formatNumber(entry.rate, {
                currencyCode: entry.invoice.currencyCode,
            });
        };
        this.transform = (entry) => {
            return {
                invoiceId: entry.invoice.id,
                invoiceNumber: entry.invoice.invoiceNo,
                referenceNumber: entry.invoice.referenceNo,
                invoiceDate: entry.invoice.invoiceDate,
                formattedInvoiceDate: entry.formattedInvoiceDate,
                amount: entry.amount,
                formattedAmount: entry.formattedAmount,
                quantity: entry.quantity,
                formattedQuantity: entry.formattedQuantity,
                rate: entry.rate,
                formattedRate: entry.formattedRate,
                customerDisplayName: entry.invoice.customer.displayName,
                customerCurrencyCode: entry.invoice.customer.currencyCode,
            };
        };
    }
    formattedAmount(item) {
        return this.formatNumber(item.amount, {
            currencyCode: item.invoice.currencyCode,
        });
    }
}
exports.ItemInvoicesTransactionsTransformer = ItemInvoicesTransactionsTransformer;
//# sourceMappingURL=ItemInvoicesTransactions.transformer.js.map