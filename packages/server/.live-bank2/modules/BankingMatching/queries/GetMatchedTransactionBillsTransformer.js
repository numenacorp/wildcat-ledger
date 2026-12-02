"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetMatchedTransactionBillsTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetMatchedTransactionBillsTransformer extends Transformer_1.Transformer {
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
    referenceNo(bill) {
        return bill.referenceNo;
    }
    amount(bill) {
        return bill.amount;
    }
    amountFormatted(bill) {
        return this.formatNumber(bill.amount, {
            currencyCode: bill.currencyCode,
            money: true,
        });
    }
    date(bill) {
        return bill.billDate;
    }
    dateFormatted(bill) {
        return this.formatDate(bill.billDate);
    }
    transactionId(bill) {
        return bill.id;
    }
    transactionType() {
        return 'Bill';
    }
    transsactionTypeFormatted() {
        return this.context.i18n.t('transaction_type.bill');
    }
    transactionNormal() {
        return 'credit';
    }
    referenceId(bill) {
        return bill.id;
    }
    referenceType() {
        return 'Bill';
    }
}
exports.GetMatchedTransactionBillsTransformer = GetMatchedTransactionBillsTransformer;
//# sourceMappingURL=GetMatchedTransactionBillsTransformer.js.map