"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetAutofillCategorizeTransctionTransformer = void 0;
const lodash_1 = require("lodash");
const Transformer_1 = require("../../../Transformer/Transformer");
class GetAutofillCategorizeTransctionTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'amount',
                'formattedAmount',
                'isRecognized',
                'date',
                'formattedDate',
                'creditAccountId',
                'debitAccountId',
                'referenceNo',
                'transactionType',
                'recognizedByRuleId',
                'recognizedByRuleName',
                'isWithdrawalTransaction',
                'isDepositTransaction',
            ];
        };
    }
    isRecognized() {
        return !!this.options.firstUncategorizedTransaction?.recognizedTransaction;
    }
    amount() {
        return (0, lodash_1.sumBy)(this.options.uncategorizedTransactions, 'amount');
    }
    formattedAmount() {
        return this.formatNumber(this.amount(), {
            currencyCode: 'USD',
            money: true,
        });
    }
    isDepositTransaction() {
        const amount = this.amount();
        return amount > 0;
    }
    isWithdrawalTransaction() {
        const amount = this.amount();
        return amount < 0;
    }
    date() {
        return this.options.firstUncategorizedTransaction?.date || null;
    }
    formattedDate() {
        return this.formatDate(this.date());
    }
    referenceNo() {
        return this.options.firstUncategorizedTransaction?.referenceNo || null;
    }
    creditAccountId() {
        return (this.options.firstUncategorizedTransaction?.recognizedTransaction
            ?.assignedAccountId || null);
    }
    debitAccountId() {
        return this.options.firstUncategorizedTransaction?.accountId || null;
    }
    transactionType() {
        const assignedCategory = this.options.firstUncategorizedTransaction?.recognizedTransaction
            ?.assignedCategory;
        return (assignedCategory ||
            (this.isDepositTransaction() ? 'other_income' : 'other_expense'));
    }
    payee() {
        return (this.options.firstUncategorizedTransaction?.recognizedTransaction
            ?.assignedPayee || null);
    }
    memo() {
        return (this.options.firstUncategorizedTransaction?.recognizedTransaction
            ?.assignedMemo || null);
    }
    recognizedByRuleId() {
        return (this.options.firstUncategorizedTransaction?.recognizedTransaction
            ?.bankRuleId || null);
    }
    recognizedByRuleName() {
        return (this.options.firstUncategorizedTransaction?.recognizedTransaction
            ?.bankRule?.name || null);
    }
}
exports.GetAutofillCategorizeTransctionTransformer = GetAutofillCategorizeTransctionTransformer;
//# sourceMappingURL=GetAutofillCategorizeTransactionTransformer.js.map