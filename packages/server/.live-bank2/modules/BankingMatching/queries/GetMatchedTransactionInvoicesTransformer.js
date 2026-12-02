"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetMatchedTransactionInvoicesTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetMatchedTransactionInvoicesTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'referenceNo',
                'amount',
                'amountFormatted',
                'transactionNo',
                'date',
                'dateFormatted',
                'transactionId',
                'transactionNo',
                'transactionType',
                'transsactionTypeFormatted',
                'transactionNormal',
                'referenceType',
                'referenceId',
            ];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
    }
    referenceNo(invoice) {
        return invoice.referenceNo;
    }
    amount(invoice) {
        return invoice.dueAmount;
    }
    amountFormatted(invoice) {
        return this.formatNumber(invoice.dueAmount, {
            currencyCode: invoice.currencyCode,
            money: true,
        });
    }
    date(invoice) {
        return invoice.invoiceDate;
    }
    dateFormatted(invoice) {
        return this.formatDate(invoice.invoiceDate);
    }
    transactionId(invoice) {
        return invoice.id;
    }
    transactionNo(invoice) {
        return invoice.invoiceNo;
    }
    transactionType(_invoice) {
        return 'SaleInvoice';
    }
    transsactionTypeFormatted(_invoice) {
        return this.context.i18n.t('transaction_type.sale_invoice');
    }
    transactionNormal() {
        return 'debit';
    }
    referenceType() {
        return 'SaleInvoice';
    }
    referenceId(transaction) {
        return transaction.id;
    }
}
exports.GetMatchedTransactionInvoicesTransformer = GetMatchedTransactionInvoicesTransformer;
//# sourceMappingURL=GetMatchedTransactionInvoicesTransformer.js.map