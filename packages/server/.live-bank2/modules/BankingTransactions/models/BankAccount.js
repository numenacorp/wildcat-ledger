"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankAccount = void 0;
const objection_1 = require("objection");
const lodash_1 = require("lodash");
const AccountTypesUtils_1 = require("../../../libs/accounts-utils/AccountTypesUtils");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
class BankAccount extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'accounts';
    }
    static get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return ['accountTypeLabel'];
    }
    get accountTypeLabel() {
        return AccountTypesUtils_1.AccountTypesUtils.getType(this.accountType, 'label');
    }
    static get resourceable() {
        return true;
    }
    static get modifiers() {
        return {
            inactiveMode(query, active = false) {
                query.where('accounts.active', !active);
            },
        };
    }
    static get relationMappings() {
        const AccountTransaction = require('models/AccountTransaction');
        return {
            transactions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: AccountTransaction.default,
                join: {
                    from: 'accounts.id',
                    to: 'accounts_transactions.accountId',
                },
            },
        };
    }
    isAccountType(accountType) {
        const types = (0, lodash_1.castArray)(accountType);
        return types.indexOf(this.accountType) !== -1;
    }
    isParentType(parentType) {
        return AccountTypesUtils_1.AccountTypesUtils.isParentTypeEqualsKey(this.accountType, parentType);
    }
    static get searchRoles() {
        return [
            { condition: 'or', fieldKey: 'name', comparator: 'contains' },
            { condition: 'or', fieldKey: 'code', comparator: 'like' },
        ];
    }
}
exports.BankAccount = BankAccount;
//# sourceMappingURL=BankAccount.js.map