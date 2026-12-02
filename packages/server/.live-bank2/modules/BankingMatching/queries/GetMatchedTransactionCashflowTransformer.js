"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetMatchedTransactionCashflowTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetMatchedTransactionCashflowTransformer extends Transformer_1.Transformer {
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
                'referenceId',
                'referenceType',
            ];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
    }
    referenceNo(invoice) {
        return invoice.referenceNo;
    }
    amount(transaction) {
        return transaction.amount;
    }
    amountFormatted(transaction) {
        return this.formatNumber(transaction.amount, {
            currencyCode: transaction.currencyCode,
            money: true,
        });
    }
    date(transaction) {
        return transaction.date;
    }
    dateFormatted(transaction) {
        return this.formatDate(transaction.date);
    }
    transactionId(transaction) {
        return transaction.id;
    }
    transactionNo(transaction) {
        return transaction.transactionNumber;
    }
    transactionType(transaction) {
        return transaction.transactionType;
    }
    transsactionTypeFormatted(transaction) {
        return transaction.transactionTypeFormatted;
    }
    transactionNormal(transaction) {
        return transaction.isCashCredit ? 'credit' : 'debit';
    }
    referenceId(transaction) {
        return transaction.id;
    }
    referenceType() {
        return 'CashflowTransaction';
    }
}
exports.GetMatchedTransactionCashflowTransformer = GetMatchedTransactionCashflowTransformer;
//# sourceMappingURL=GetMatchedTransactionCashflowTransformer.js.map