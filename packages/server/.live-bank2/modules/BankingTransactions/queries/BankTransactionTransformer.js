"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankTransactionTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class BankTransactionTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedAmount',
                'transactionTypeFormatted',
                'formattedDate',
                'formattedCreatedAt',
            ];
        };
        this.formattedAmount = (transaction) => {
            return this.formatNumber(transaction.amount, {
                currencyCode: transaction.currencyCode,
                excerptZero: true,
            });
        };
        this.transactionTypeFormatted = (transaction) => {
            return this.context.i18n.t(transaction.transactionType);
        };
        this.formattedDate = (invoice) => {
            return this.formatDate(invoice.date);
        };
        this.formattedCreatedAt = (invoice) => {
            return this.formatDate(invoice.createdAt);
        };
    }
}
exports.BankTransactionTransformer = BankTransactionTransformer;
//# sourceMappingURL=BankTransactionTransformer.js.map