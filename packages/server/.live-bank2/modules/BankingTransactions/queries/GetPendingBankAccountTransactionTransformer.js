"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetPendingBankAccountTransactionTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class GetPendingBankAccountTransactionTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedAmount',
                'formattedDate',
                'formattedDepositAmount',
                'formattedWithdrawalAmount',
            ];
        };
        this.excludeAttributes = () => {
            return [];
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
}
exports.GetPendingBankAccountTransactionTransformer = GetPendingBankAccountTransactionTransformer;
//# sourceMappingURL=GetPendingBankAccountTransactionTransformer.js.map