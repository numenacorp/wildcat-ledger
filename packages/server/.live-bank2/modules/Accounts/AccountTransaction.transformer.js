"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccountTransactionTransformer = void 0;
const Transformer_1 = require("../Transformer/Transformer");
class AccountTransactionTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'date',
                'formattedDate',
                'transactionType',
                'transactionId',
                'transactionTypeFormatted',
                'credit',
                'debit',
                'formattedCredit',
                'formattedDebit',
                'fcCredit',
                'fcDebit',
                'formattedFcCredit',
                'formattedFcDebit',
            ];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
    }
    formattedDate(transaction) {
        return this.formatDate(transaction.date);
    }
    transactionTypeFormatted(transaction) {
        return this.context.i18n.t(transaction.referenceTypeFormatted);
    }
    transactionType(transaction) {
        return transaction.referenceType;
    }
    transactionId(transaction) {
        return transaction.referenceId;
    }
    formattedCredit(transaction) {
        return this.formatMoney(transaction.credit, {
            excerptZero: true,
        });
    }
    formattedDebit(transaction) {
        return this.formatMoney(transaction.debit, {
            excerptZero: true,
        });
    }
    fcCredit(transaction) {
        return transaction.credit * transaction.exchangeRate;
    }
    fcDebit(transaction) {
        return transaction.debit * transaction.exchangeRate;
    }
    formattedFcCredit(transaction) {
        return this.formatMoney(this.fcCredit(transaction), {
            currencyCode: transaction.currencyCode,
            excerptZero: true,
        });
    }
    formattedFcDebit(transaction) {
        return this.formatMoney(this.fcDebit(transaction), {
            currencyCode: transaction.currencyCode,
            excerptZero: true,
        });
    }
}
exports.AccountTransactionTransformer = AccountTransactionTransformer;
//# sourceMappingURL=AccountTransaction.transformer.js.map