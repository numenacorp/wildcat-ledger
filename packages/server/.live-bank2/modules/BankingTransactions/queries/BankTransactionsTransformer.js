"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankTransactionsTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class BankTransactionsTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return ['deposit', 'withdrawal', 'formattedDeposit', 'formattedWithdrawal'];
        };
        this.excludeAttributes = () => {
            return [
                'credit',
                'debit',
                'index',
                'index_group',
                'item_id',
                'item_quantity',
                'contact_type',
                'contact_id',
            ];
        };
        this.deposit = (transaction) => {
            return transaction.debit;
        };
        this.withdrawal = (transaction) => {
            return transaction.credit;
        };
        this.formattedWithdrawal = (transaction) => {
            return this.formatNumber(transaction.credit, {
                currencyCode: transaction.currencyCode,
                excerptZero: true,
            });
        };
        this.formattedDeposit = (transaction) => {
            return this.formatNumber(transaction.debit, {
                currencyCode: transaction.currencyCode,
                excerptZero: true,
            });
        };
    }
}
exports.BankTransactionsTransformer = BankTransactionsTransformer;
//# sourceMappingURL=BankTransactionsTransformer.js.map