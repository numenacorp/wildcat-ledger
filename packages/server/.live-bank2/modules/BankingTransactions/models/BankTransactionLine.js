"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankTransactionLine = void 0;
const objection_1 = require("objection");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
class BankTransactionLine extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'cashflow_transaction_lines';
    }
    static get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get resourceable() {
        return false;
    }
    static get relationMappings() {
        const { Account } = require('../../Accounts/models/Account.model');
        return {
            cashflowAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'cashflow_transaction_lines.cashflowAccountId',
                    to: 'accounts.id',
                },
            },
            creditAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'cashflow_transaction_lines.creditAccountId',
                    to: 'accounts.id',
                },
            },
        };
    }
}
exports.BankTransactionLine = BankTransactionLine;
//# sourceMappingURL=BankTransactionLine.js.map