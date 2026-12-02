"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetMatchedTransactionExpensesTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetMatchedTransactionExpensesTransformer extends Transformer_1.Transformer {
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
    referenceNo(expense) {
        return expense.referenceNo;
    }
    amount(expense) {
        return expense.totalAmount;
    }
    amountFormatted(expense) {
        return this.formatNumber(expense.totalAmount, {
            currencyCode: expense.currencyCode,
            money: true,
        });
    }
    date(expense) {
        return expense.paymentDate;
    }
    dateFormatted(expense) {
        return this.formatDate(expense.paymentDate);
    }
    transactionId(expense) {
        return expense.id;
    }
    transactionNo(expense) {
        return expense.expenseNo;
    }
    transactionType() {
        return 'Expense';
    }
    transsactionTypeFormatted() {
        return this.context.i18n.t('transaction_type.expense');
    }
    transactionNormal() {
        return 'credit';
    }
    referenceType() {
        return 'Expense';
    }
    referenceId(transaction) {
        return transaction.id;
    }
}
exports.GetMatchedTransactionExpensesTransformer = GetMatchedTransactionExpensesTransformer;
//# sourceMappingURL=GetMatchedTransactionExpensesTransformer.js.map