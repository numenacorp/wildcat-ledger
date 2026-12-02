"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankTransaction = void 0;
const objection_1 = require("objection");
const Model_1 = require("../../../models/Model");
const utils_1 = require("../utils");
const constants_1 = require("../constants");
class BankTransaction extends Model_1.BaseModel {
    static get tableName() {
        return 'cashflow_transactions';
    }
    static get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return [
            'localAmount',
            'transactionTypeFormatted',
            'isPublished',
            'typeMeta',
            'isCashCredit',
            'isCashDebit',
        ];
    }
    get localAmount() {
        return this.amount * this.exchangeRate;
    }
    get isPublished() {
        return !!this.publishedAt;
    }
    get typeMeta() {
        return (0, utils_1.getCashflowTransactionType)(this.transactionType);
    }
    get isCashCredit() {
        return this.typeMeta?.direction === constants_1.CASHFLOW_DIRECTION.OUT;
    }
    get isCashDebit() {
        return this.typeMeta?.direction === constants_1.CASHFLOW_DIRECTION.IN;
    }
    get isCategroizedTranasction() {
        return !!this.uncategorizedTransaction;
    }
    static get modifiers() {
        return {
            published(query) {
                query.whereNot('published_at', null);
            },
            notCategorized(query) {
                query.whereNull('cashflowTransactions.uncategorizedTransactionId');
            },
            categorized(query) {
                query.whereNotNull('cashflowTransactions.uncategorizedTransactionId');
            },
        };
    }
    static get relationMappings() {
        const { BankTransactionLine } = require('./BankTransactionLine');
        const { AccountTransaction, } = require('../../Accounts/models/AccountTransaction.model');
        const { Account } = require('../../Accounts/models/Account.model');
        const { MatchedBankTransaction, } = require('../../BankingMatching/models/MatchedBankTransaction');
        return {
            entries: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: BankTransactionLine,
                join: {
                    from: 'cashflow_transactions.id',
                    to: 'cashflow_transaction_lines.cashflowTransactionId',
                },
                filter: (query) => {
                    query.orderBy('index', 'ASC');
                },
            },
            transactions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: AccountTransaction,
                join: {
                    from: 'cashflow_transactions.id',
                    to: 'accounts_transactions.referenceId',
                },
                filter(builder) {
                    builder.where('reference_type', 'CashflowTransaction');
                },
            },
            cashflowAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'cashflow_transactions.cashflowAccountId',
                    to: 'accounts.id',
                },
            },
            creditAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'cashflow_transactions.creditAccountId',
                    to: 'accounts.id',
                },
            },
            matchedBankTransaction: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: MatchedBankTransaction,
                join: {
                    from: 'cashflow_transactions.id',
                    to: 'matched_bank_transactions.referenceId',
                },
                filter: (query) => {
                    const referenceTypes = (0, utils_1.getCashflowAccountTransactionsTypes)();
                    query.whereIn('reference_type', referenceTypes);
                },
            },
        };
    }
}
exports.BankTransaction = BankTransaction;
//# sourceMappingURL=BankTransaction.js.map