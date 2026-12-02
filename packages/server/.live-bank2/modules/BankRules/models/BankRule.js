"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankRule = void 0;
const objection_1 = require("objection");
const TenantBaseModel_1 = require("../../System/models/TenantBaseModel");
class BankRule extends TenantBaseModel_1.TenantBaseModel {
    static get tableName() {
        return 'bank_rules';
    }
    static get timestamps() {
        return ['createdAt', 'updatedAt'];
    }
    static get virtualAttributes() {
        return [];
    }
    static get relationMappings() {
        const { BankRuleCondition } = require('./BankRuleCondition');
        const { Account } = require('../../Accounts/models/Account.model');
        return {
            conditions: {
                relation: objection_1.Model.HasManyRelation,
                modelClass: BankRuleCondition,
                join: {
                    from: 'bank_rules.id',
                    to: 'bank_rule_conditions.ruleId',
                },
            },
            assignAccount: {
                relation: objection_1.Model.BelongsToOneRelation,
                modelClass: Account,
                join: {
                    from: 'bank_rules.assignAccountId',
                    to: 'accounts.id',
                },
            },
        };
    }
}
exports.BankRule = BankRule;
//# sourceMappingURL=BankRule.js.map