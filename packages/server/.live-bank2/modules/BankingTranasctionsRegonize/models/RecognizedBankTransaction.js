"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RecognizedBankTransaction = void 0;
const Model_1 = require("../../../models/Model");
const objection_1 = require("objection");
class RecognizedBankTransaction extends Model_1.BaseModel {
    static get tableName() {
        return 'recognized_bank_transactions';
    }
    get timestamps() {
        return [];
    }
    static get virtualAttributes() {
        return [];
    }
    static get relationMappings() {
        const { UncategorizedBankTransaction, } = require('../../BankingTransactions/models/UncategorizedBankTransaction');
        const { Account } = require('../../Accounts/models/Account.model');
        const { BankRule } = require('../../BankRules/models/BankRule');
        return {
            uncategorizedTransactions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: UncategorizedBankTransaction,
                join: {
                    from: 'recognized_bank_transactions.uncategorizedTransactionId',
                    to: 'uncategorized_cashflow_transactions.id',
                },
            },
            assignAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'recognized_bank_transactions.assignedAccountId',
                    to: 'accounts.id',
                },
            },
            bankRule: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: BankRule,
                join: {
                    from: 'recognized_bank_transactions.bankRuleId',
                    to: 'bank_rules.id',
                },
            },
        };
    }
}
exports.RecognizedBankTransaction = RecognizedBankTransaction;
//# sourceMappingURL=RecognizedBankTransaction.js.map