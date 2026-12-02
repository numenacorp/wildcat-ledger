"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UncategorizedTransactionTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class UncategorizedTransactionTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedAmount',
                'formattedDate',
                'formattedDepositAmount',
                'formattedWithdrawalAmount',
                'assignedAccountId',
                'assignedAccountName',
                'assignedAccountCode',
                'assignedPayee',
                'assignedMemo',
                'assignedCategory',
                'assignedCategoryFormatted',
            ];
        };
        this.excludeAttributes = () => {
            return ['recognizedTransaction'];
        };
    }
    formattedDate(transaction) {
        return this.formatDate(transaction.date);
    }
    formattedAmount(transaction) {
        return this.formatNumber(transaction.amount, {
            currencyCode: transaction.currencyCode,
        });
    }
    formattedDepositAmount(transaction) {
        if (transaction.isDepositTransaction) {
            return this.formatNumber(transaction.deposit, {
                currencyCode: transaction.currencyCode,
            });
        }
        return '';
    }
    formattedWithdrawalAmount(transaction) {
        if (transaction.isWithdrawalTransaction) {
            return this.formatNumber(transaction.withdrawal, {
                currencyCode: transaction.currencyCode,
            });
        }
        return '';
    }
    assignedAccountId(transaction) {
        return transaction.recognizedTransaction?.assignedAccountId;
    }
    assignedAccountName(transaction) {
        return transaction.recognizedTransaction?.assignAccount?.name;
    }
    assignedAccountCode(transaction) {
        return transaction.recognizedTransaction?.assignAccount?.code;
    }
    getAssignedPayee(transaction) {
        return transaction.recognizedTransaction?.assignedPayee;
    }
    assignedMemo(transaction) {
        return transaction.recognizedTransaction?.assignedMemo;
    }
    assignedCategory(transaction) {
        return transaction.recognizedTransaction?.assignedCategory;
    }
    assignedCategoryFormatted() {
        return this.context.i18n.t('banking.assigned_category.other_income');
    }
}
exports.UncategorizedTransactionTransformer = UncategorizedTransactionTransformer;
//# sourceMappingURL=UncategorizedTransaction.transformer.js.map