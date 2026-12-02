"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetRecognizedTransactionTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetRecognizedTransactionTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'uncategorizedTransactionId',
                'referenceNo',
                'description',
                'payee',
                'amount',
                'formattedAmount',
                'date',
                'formattedDate',
                'assignedAccountId',
                'assignedAccountName',
                'assignedAccountCode',
                'assignedPayee',
                'assignedMemo',
                'assignedCategory',
                'assignedCategoryFormatted',
                'withdrawal',
                'deposit',
                'isDepositTransaction',
                'isWithdrawalTransaction',
                'formattedDepositAmount',
                'formattedWithdrawalAmount',
                'bankRuleId',
                'bankRuleName',
            ];
        };
        this.excludeAttributes = () => {
            return ['*'];
        };
        this.uncategorizedTransactionId = (transaction) => {
            return transaction.id;
        };
    }
    referenceNo(transaction) {
        return transaction.referenceNo;
    }
    description(transaction) {
        return transaction.description;
    }
    payee(transaction) {
        return transaction.payee;
    }
    amount(transaction) {
        return transaction.amount;
    }
    formattedAmount(transaction) {
        return this.formatNumber(transaction.formattedAmount, {
            money: true,
        });
    }
    date(transaction) {
        return transaction.date;
    }
    formattedDate(transaction) {
        return this.formatDate(transaction.date);
    }
    assignedAccountId(transaction) {
        return transaction.recognizedTransaction.assignedAccountId;
    }
    assignedAccountName(transaction) {
        return transaction.recognizedTransaction.assignAccount.name;
    }
    assignedAccountCode(transaction) {
        return transaction.recognizedTransaction.assignAccount.code;
    }
    getAssignedPayee(transaction) {
        return transaction.recognizedTransaction.assignedPayee;
    }
    assignedMemo(transaction) {
        return transaction.recognizedTransaction.assignedMemo;
    }
    assignedCategory(transaction) {
        return transaction.recognizedTransaction.assignedCategory;
    }
    assignedCategoryFormatted() {
        return this.context.i18n.t('banking.assigned_category.other_income');
    }
    isWithdrawal(transaction) {
        return transaction.withdrawal;
    }
    isDeposit(transaction) {
        return transaction.deposit;
    }
    isDepositTransaction(transaction) {
        return transaction.isDepositTransaction;
    }
    isWithdrawalTransaction(transaction) {
        return transaction.isWithdrawalTransaction;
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
    bankRuleId(transaction) {
        return transaction.recognizedTransaction.bankRuleId;
    }
    bankRuleName(transaction) {
        return transaction.recognizedTransaction.bankRule.name;
    }
}
exports.GetRecognizedTransactionTransformer = GetRecognizedTransactionTransformer;
//# sourceMappingURL=GetRecognizedTransactionTransformer.js.map