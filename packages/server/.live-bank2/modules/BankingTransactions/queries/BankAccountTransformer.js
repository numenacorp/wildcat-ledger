"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashflowAccountTransformer = void 0;
const Transformer_1 = require("../../Transformer/Transformer");
class CashflowAccountTransformer extends Transformer_1.Transformer {
    constructor() {
        super(...arguments);
        this.includeAttributes = () => {
            return [
                'formattedAmount',
                'lastFeedsUpdatedAt',
                'lastFeedsUpdatedAtFormatted',
                'lastFeedsUpdatedFromNow',
                'uncategorizedTransactionsCount',
            ];
        };
        this.excludeAttributes = () => {
            return [
                'predefined',
                'index',
                'accountRootType',
                'accountTypeLabel',
                'accountParentType',
                'isBalanceSheetAccount',
                'isPlSheet',
            ];
        };
        this.formattedAmount = (account) => {
            return this.formatNumber(account.amount, {
                currencyCode: account.currencyCode,
            });
        };
    }
    lastFeedsUpdatedAtFormatted(account) {
        return account.lastFeedsUpdatedAt
            ? this.formatDate(account.lastFeedsUpdatedAt)
            : '';
    }
    lastFeedsUpdatedFromNow(account) {
        return account.lastFeedsUpdatedAt
            ? this.formatDateFromNow(account.lastFeedsUpdatedAt)
            : '';
    }
    uncategorizedTransactionsCount(account) {
        return account['uncategorizedTransactions'] || 0;
    }
}
exports.CashflowAccountTransformer = CashflowAccountTransformer;
//# sourceMappingURL=BankAccountTransformer.js.map